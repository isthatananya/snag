import { createRoot } from "react-dom/client";
import { useState } from "react";
import {
  Popover,
  PopoverClose,
  PopoverAnchor,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
} from "./popover";

const names = {
  search: "Search",
  view: "Read a file",
  create: "Create a file",
  edit: "Edit source",
  edit_test: "Edit a test",
  run_tests: "Run tests",
  run_repro: "Run a script",
  submit: "Submit",
  other: "Shell command",
};

function Atlas({ nodes, index, onSelect }) {
  const [current, setCurrent] = useState(index);
  const node = nodes[current];
  function move(delta) {
    const next = (current + delta + nodes.length) % nodes.length;
    setCurrent(next);
    onSelect(next);
  }
  const [milestone, action, output] = node.key.split("|");
  const summary =
    milestone === "start"
      ? "Before the agent’s first action."
      : "Milestones · " + CA.milestoneName(milestone) + ".";
  return (
    <>
      <PopoverHeader>
        <small>Cross-task atlas</small>
        <PopoverTitle>
          {names[action] || "Start of run"}
          {output === "X1" && " · Error"}
        </PopoverTitle>
        <PopoverDescription>{summary}</PopoverDescription>
      </PopoverHeader>
      <dl>
        <div>
          <dt>Runs</dt>
          <dd>{CA.num(node.runs)}</dd>
        </div>
        {node.tasks > 0 && (
          <div>
            <dt>Tasks</dt>
            <dd>{CA.num(node.tasks)}</dd>
          </div>
        )}
        <div>
          <dt>vs task average</dt>
          <dd className={node.adv == null ? "" : node.adv < 0 ? "out-red" : "pos"}>
            {node.adv == null ? "Too few runs" : CA.pts(node.adv)}
          </dd>
        </div>
      </dl>
      <code aria-live="polite">{node.key}</code>
      <div className="card-nav">
        <button aria-label="Previous state" onClick={() => move(-1)}>
          ←
        </button>
        <span>
          {current + 1} / {nodes.length}
        </span>
        <button aria-label="Next state" onClick={() => move(1)}>
          →
        </button>
      </div>
    </>
  );
}

function Step({ row, base, title, context, step }) {
  return (
    <>
      <PopoverHeader>
        <small>Replay · Step {String(step).padStart(2, "0")}</small>
        <PopoverTitle>{title}</PopoverTitle>
        <PopoverDescription>{context}</PopoverDescription>
      </PopoverHeader>
      <dl>
        <div>
          <dt>Solved from here</dt>
          <dd>{row.n ? row.k + " of " + row.n : "No matches"}</dd>
        </div>
        <div>
          <dt>Task average</dt>
          <dd>{CA.pct(base)}</dd>
        </div>
      </dl>
      <PopoverClose asChild>
        <a href="#replay-panel">
          View replay <span aria-hidden="true">↓</span>
        </a>
      </PopoverClose>
    </>
  );
}

function Inspector({ selection }) {
  const [open, setOpen] = useState(true);
  const { anchor, source, onDismiss } = selection;
  return (
    <Popover
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        if (!value) onDismiss();
      }}
    >
      <PopoverAnchor virtualRef={{ current: anchor }} />
      <PopoverContent
        side={selection.step ? "bottom" : "top"}
        sideOffset={12}
        collisionPadding={15}
        hideWhenDetached
        aria-label={selection.step ? "Replay evidence" : "State details"}
        onEscapeKeyDown={() => source.focus({ preventScroll: true })}
        onCloseAutoFocus={(e) => e.preventDefault()}
        onPointerDownOutside={(e) => {
          if (document.getElementById("pin").contains(e.target)) e.preventDefault();
        }}
      >
        <PopoverClose
          className="dismiss"
          aria-label="Close details"
          onClick={() => source.focus({ preventScroll: true })}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="m3 3 10 10M3 13 13 3" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </PopoverClose>
        {selection.step ? <Step {...selection} /> : <Atlas {...selection} />}
      </PopoverContent>
    </Popover>
  );
}

const root = createRoot(document.getElementById("inspector"));
let id = 0;
export function show(selection) {
  root.render(selection ? <Inspector selection={selection} key={++id} /> : null);
}
