"""Smoke test: a few GRPO steps of a small open model against CheckAgentEnv, on Modal.

    modal run checkagent/rl/smoke_grpo.py            -> results/rl_smoke.json

Proves the loop runs end to end (policy -> env.step -> shaped reward -> tests -> gradient step).
It is not meant to show learning, and nothing here claims a training gain.

Setup, fixed before running:
  model      Qwen/Qwen2.5-0.5B-Instruct, full fine-tune, AdamW lr 1e-6, bf16
  tasks      3 bench v2 tasks (local sandboxes inside the container, real hidden tests), start="beginning";
             SWE-bench-image tasks and start="wrong_turn" need a sandbox per episode and are left to the
             real trainer (see docs/rl.md)
  episodes   G = 4 per task per iteration, at most 4 turns, one shell or SWE-agent command per turn
  estimator  per-turn group-relative advantage: reward-to-go G_t (shaping plus the final outcome)
             normalised across the group's episodes at the same turn index. With one scalar per episode
             the shaping would telescope to a constant and cancel (docs/rl.md), so it is credited per turn.
  iterations 3, one gradient step each
  GPU        one L4; spend cap $15
"""
from __future__ import annotations

import json
import time
from pathlib import Path

import modal

ROOT = Path(__file__).resolve().parent.parent.parent
MODEL = "Qwen/Qwen2.5-0.5B-Instruct"
TASKS = ["retry_backoff", "misedit_formats", "ttl_cache"]
G, MAX_TURNS, ITERS, LR = 4, 4, 3, 1e-6
GPU = "L4"
USD_PER_HOUR = 0.80          # Modal L4 list price, for the cost estimate in the result file

image = (
    modal.Image.debian_slim(python_version="3.12")
    .apt_install("bash")
    .pip_install("torch==2.5.1", "transformers==4.46.3", "accelerate", "numpy", "relate-db>=1.6", "pytest")
    .add_local_dir(ROOT / "checkagent", "/repo/checkagent", ignore=["**/__pycache__"])
    .add_local_dir(ROOT / "bench" / "v2", "/repo/bench/v2", ignore=["transcripts*", "**/__pycache__"])
    .add_local_file(ROOT / "data" / "atlas.rl", "/repo/data/atlas.rl")
    .add_local_dir(ROOT / "rules", "/repo/rules", ignore=["**/__pycache__"])
    .add_local_file(ROOT / "results" / "rules.json", "/repo/results/rules.json")
    .add_local_dir(ROOT / "queries", "/repo/queries")
)
app = modal.App("checkagent-grpo-smoke", image=image)

SYSTEM = ("You fix bugs in a Python repository. Each turn, reply with exactly one shell command in a ```bash``` "
          "block. SWE-agent commands also work: open <file>, find_file <name>, search_dir <text>, "
          "edit <start>:<end> ... end_of_edit. Reply `submit` when done.")


@app.function(gpu=GPU, timeout=3600)
def train() -> dict:
    import sys
    sys.path.insert(0, "/repo")
    import torch
    from transformers import AutoModelForCausalLM, AutoTokenizer

    from checkagent.grammar import extract_command
    from checkagent.rl import env as E

    t_start = time.time()
    tok = AutoTokenizer.from_pretrained(MODEL)
    model = AutoModelForCausalLM.from_pretrained(MODEL, torch_dtype=torch.bfloat16).cuda()
    opt = torch.optim.AdamW(model.parameters(), lr=LR)
    env = E.CheckAgentEnv({t: E.bench_v2_spec(t) for t in TASKS}, max_steps=MAX_TURNS)

    def rollout(task):
        msgs = [{"role": "system", "content": SYSTEM}, {"role": "user", "content": env.reset(task)}]
        turns, rewards, infos = [], [], []
        done = False
        while not done:
            prompt = tok.apply_chat_template(msgs, add_generation_prompt=True, return_tensors="pt").cuda()
            with torch.no_grad():
                out = model.generate(prompt, max_new_tokens=160, do_sample=True, temperature=1.0, top_p=0.95,
                                     pad_token_id=tok.eos_token_id)
            gen = out[0, prompt.shape[1]:]
            text = tok.decode(gen, skip_special_tokens=True)
            cmd = extract_command(text) or text.strip().split("\n", 1)[0] or "submit"
            obs, r, done, info = env.step(cmd)
            turns.append((prompt[0], gen))
            rewards.append(r)
            infos.append({k: info[k] for k in ("state", "action", "error", "shaping", "light") if k in info}
                         | ({"tests_pass": info["tests_pass"]} if "tests_pass" in info else {}))
            msgs += [{"role": "assistant", "content": text}, {"role": "user", "content": obs[-3000:]}]
        env.close()
        return turns, rewards, infos

    log = []
    for it in range(ITERS):
        t0 = time.time()
        batch = []          # (prompt_ids, gen_ids, advantage)
        it_log = {"iteration": it + 1, "episodes": []}
        for task in TASKS:
            eps = [rollout(task) for _ in range(G)]
            rtg = []
            for _, rs, _ in eps:
                g, acc = [], 0.0
                for r in reversed(rs):
                    acc += r
                    g.append(acc)
                rtg.append(g[::-1])
            for t in range(MAX_TURNS):
                vals = [g[t] for g in rtg if len(g) > t]
                if len(vals) < 2:
                    continue
                mu = sum(vals) / len(vals)
                sd = (sum((v - mu) ** 2 for v in vals) / len(vals)) ** 0.5
                for (turns, _, _), g in zip(eps, rtg):
                    if len(g) > t:
                        batch.append((turns[t][0], turns[t][1], (g[t] - mu) / (sd + 1e-6)))
            for turns, rs, infos in eps:
                it_log["episodes"].append({"task": task, "turns": len(rs), "return": round(sum(rs), 4),
                                           "tests_pass": infos[-1].get("tests_pass"),
                                           "shaping_sum": round(sum(i["shaping"] for i in infos), 4),
                                           "states": [i["state"] for i in infos]})
        model.train()
        opt.zero_grad()
        loss_total, n = 0.0, 0
        for prompt, gen, adv in batch:
            if adv == 0 or len(gen) == 0:
                continue
            ids = torch.cat([prompt, gen]).unsqueeze(0)
            logits = model(ids).logits[0, prompt.shape[0] - 1:-1].float()
            lp = torch.log_softmax(logits, -1).gather(1, gen.unsqueeze(1)).squeeze(1).mean()
            loss = -adv * lp / max(1, len(batch))
            loss.backward()
            loss_total += float(loss)
            n += 1
        torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
        opt.step()
        model.eval()
        eps = it_log["episodes"]
        it_log.update(turn_samples=len(batch), updated_on=n, loss=round(loss_total, 6),
                      mean_return=round(sum(e["return"] for e in eps) / len(eps), 4),
                      tests_pass_rate=round(sum(e["tests_pass"] or 0 for e in eps) / len(eps), 3),
                      seconds=round(time.time() - t0, 1))
        log.append(it_log)
        print(json.dumps({k: v for k, v in it_log.items() if k != "episodes"}), flush=True)
    secs = time.time() - t_start
    return {"iterations": log, "gpu_seconds": round(secs, 1)}


@app.local_entrypoint()
def main():
    t0 = time.time()
    res = train.remote()
    wall = time.time() - t0
    out = {
        "what": "GRPO smoke test: proves policy -> CheckAgentEnv.step -> shaped reward -> tests -> gradient step runs "
                "end to end. Not a training result; no claim of learning.",
        "model": MODEL, "tasks": TASKS, "start": "beginning", "group_size": G, "max_turns": MAX_TURNS,
        "iterations": ITERS, "lr": LR, "gpu": GPU,
        "estimator": "per-turn group-relative advantage on reward-to-go (shaping plus final tests-pass outcome)",
        "reward": "per step LAMBDA * (gamma * Phi(s') - Phi(s)), Phi(terminal) = 0; plus tests pass (0/1) on the last step",
        "gpu_seconds": res["gpu_seconds"], "wall_seconds": round(wall, 1),
        "cost_usd_estimate": round(res["gpu_seconds"] / 3600 * USD_PER_HOUR, 2),
        "cost_note": f"GPU time x {USD_PER_HOUR} USD/h list price; check the Modal dashboard for the billed amount",
        "log": res["iterations"],
    }
    (ROOT / "results" / "rl_smoke.json").write_text(json.dumps(out, indent=1), encoding="utf-8")
    print(f"wrote results/rl_smoke.json: {res['gpu_seconds']}s GPU, about ${out['cost_usd_estimate']}")
