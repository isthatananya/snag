"""Render launch cards from committed results with headless Chrome."""
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MEDIA = ROOT / "media"
WORK = ROOT / "work" / "media"
CHROME = Path(r"C:\Program Files\Google\Chrome\Application\chrome.exe")


def read(path):
    return json.loads((ROOT / path).read_text(encoding="utf-8"))


def page(body, height=675):
    return f"""<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
* {{ box-sizing:border-box }} html,body {{ margin:0; width:1200px; height:{height}px; overflow:hidden; background:#080808; color:#eceae5; }}
body {{ font-family:Geist,Arial,sans-serif; }} .card {{ position:relative; width:1200px; height:{height}px; padding:68px 76px; overflow:hidden;
background:linear-gradient(120deg,#101010 0%,#080808 72%); }}
.card:before {{ content:""; position:absolute; inset:0; background-image:linear-gradient(#ffffff08 1px,transparent 1px),linear-gradient(90deg,#ffffff08 1px,transparent 1px); background-size:36px 36px; opacity:.5; }}
.card>* {{ position:relative }} .top {{ display:flex; justify-content:space-between; align-items:center; font:500 20px 'Geist Mono',monospace; letter-spacing:.08em; text-transform:uppercase; color:#c9c5be }}
.dot {{ display:inline-block; width:11px; height:11px; background:#E0102B; border-radius:50%; margin-right:13px; }}
.rule {{ height:2px; background:#E0102B; width:110px; margin:42px 0 28px; }}
.eyebrow {{ font:500 19px 'Geist Mono',monospace; color:#b7b2ab; text-transform:uppercase; letter-spacing:.06em; }}
.big {{ font-size:158px; line-height:1; letter-spacing:-.08em; font-weight:600; color:#f5f3ef; margin:20px 0 12px; }}
.big .accent,.accent {{ color:#E0102B; }} .label {{ font-size:30px; line-height:1.22; letter-spacing:-.025em; max-width:925px; }}
.secondary {{ margin-top:28px; border-top:1px solid #373432; padding-top:22px; font-size:23px; color:#c4bfb8; }}
.footer {{ position:absolute; left:76px; right:76px; bottom:40px; display:flex; justify-content:space-between; font:400 20px 'Geist Mono',monospace; color:#b7b2ab; }}
.pair {{ display:flex; gap:55px; margin-top:46px; }} .item {{ flex:1; border-top:2px solid #E0102B; padding-top:24px; }}
.item .num {{ font-size:111px; font-weight:600; letter-spacing:-.075em; line-height:1; }} .item .num small {{ font-size:35px; letter-spacing:-.02em; color:#E0102B; }}
.item .desc {{ font-size:26px; line-height:1.2; max-width:440px; margin-top:24px; }}
.og-title {{ font-size:118px; font-weight:600; letter-spacing:-.065em; line-height:1; margin-top:66px; }}
.og-sub {{ font-size:42px; line-height:1.13; max-width:900px; margin-top:30px; }}
</style></head><body><div class="card">{body}</div></body></html>"""


def render(name, body, height=675):
    html = WORK / f"{name}.html"
    out = (ROOT / "docs" / "og.png") if name == "og" else (MEDIA / f"{name}.png")
    html.write_text(page(body, height), encoding="utf-8")
    cmd = [str(CHROME), "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
           "--force-device-scale-factor=1", "--virtual-time-budget=2500", f"--window-size=1200,{height}",
           f"--screenshot={out}", html.as_uri()]
    subprocess.run(cmd, check=True, capture_output=True, text=True)
    if not out.exists() or out.stat().st_size < 10000:
        raise RuntimeError(f"render failed: {out}")
    print(out.relative_to(ROOT), out.stat().st_size)


def main():
    if not CHROME.exists():
        raise SystemExit("headless Chrome is unavailable")
    MEDIA.mkdir(exist_ok=True)
    WORK.mkdir(parents=True, exist_ok=True)
    h = read("results/headlines.json")
    summary = read("site/data/summary.json")["counters"]
    pct = h["wrong_turn_failed_runs"]["pct_took_bad_branch"]
    steps = int(h["median_steps_wasted_after_no_return"]["value"])
    rules = (ROOT / "rules" / "RESULTS.md").read_text(encoding="utf-8")
    def effect(rule):
        line = next(s for s in rules.splitlines() if s.startswith(f"| {rule} "))
        return re.search(r"\| -([0-9.]+) \(", line).group(1)
    error, edits = effect("CA003"), effect("CA001")
    top = '<div class="top"><span><i class="dot"></i>Snag / results</span><span>01 / wrong turn</span></div>'
    render("card_wrong_turn", top + f'<div class="rule"></div><div class="eyebrow">the losing branch</div><div class="big">{pct}<span class="accent">%</span></div>'
           '<div class="label">of failed runs on tasks with a wrong turn took it.</div>'
           f'<div class="secondary">separately, failed runs kept going a median <span class="accent">{steps} more steps</span> after the point of no return.</div>'
           '<div class="footer"><span>held-out tasks</span><span>results/headlines.json</span></div>')
    top = '<div class="top"><span><i class="dot"></i>Snag / results</span><span>02 / doom loops</span></div>'
    render("card_doom_loops", top + '<div class="rule"></div><div class="eyebrow">resolve rate against same-task runs</div>'
           f'<div class="pair"><div class="item"><div class="num">-{error}<small> pts</small></div><div class="desc">the same error 3 times</div></div>'
           f'<div class="item"><div class="num">-{edits}<small> pts</small></div><div class="desc">2 rejected edits in a row</div></div></div>'
           '<div class="footer"><span>held-out; length-matched checks pass</span><span>rules/RESULTS.md</span></div>')
    render("og", '<div class="top"><span><i class="dot"></i>Snag</span><span>one graph per task</span></div>'
           '<div class="og-title">the wrong <span class="accent">turn.</span></div>'
           '<div class="og-sub">a check-engine light for coding agents.</div>'
           f'<div class="footer"><span>{summary["runs"]:,} real runs / {summary["tasks"]} tasks</span><span>Snag</span></div>', 630)


if __name__ == "__main__":
    main()
