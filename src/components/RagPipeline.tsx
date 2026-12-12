import { useRef, useState } from "react";
import { portfolio } from "../data/portfolio";

export function RagPipeline() {
  const stages = portfolio.ai.stages;
  const [activeId, setActiveId] = useState(stages[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = Math.max(
    0,
    stages.findIndex((stage) => stage.id === activeId),
  );
  const active = stages[activeIndex] ?? stages[0];

  const move = (next: number) => {
    const count = stages.length;
    const index = (next + count) % count;
    setActiveId(stages[index].id);
    tabRefs.current[index]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Retrieval-augmented generation pipeline"
        className="grid gap-3 lg:grid-cols-5"
      >
        {stages.map((stage, index) => {
          const selected = stage.id === active.id;
          const connectorLit = activeIndex === index || activeIndex === index + 1;
          return (
            <button
              key={stage.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={`rag-tab-${stage.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="rag-panel"
              tabIndex={selected ? 0 : -1}
              className={`relative h-full rounded-2xl border px-4 py-4 text-left transition-colors ${
                selected
                  ? "border-blue/50 bg-blue/10"
                  : "border-white/10 bg-white/[0.02] hover:border-white/25"
              } ${
                index < stages.length - 1
                  ? `lg:after:absolute lg:after:top-8 lg:after:left-full lg:after:z-10 lg:after:h-px lg:after:w-3 lg:after:content-[''] ${
                      connectorLit ? "lg:after:bg-blue/70" : "lg:after:bg-white/20"
                    }`
                  : ""
              }`}
              onClick={() => setActiveId(stage.id)}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                  event.preventDefault();
                  move(index + 1);
                } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                  event.preventDefault();
                  move(index - 1);
                } else if (event.key === "Home") {
                  event.preventDefault();
                  move(0);
                } else if (event.key === "End") {
                  event.preventDefault();
                  move(stages.length - 1);
                }
              }}
            >
              <span
                className={`grid size-8 place-items-center rounded-full border font-serif text-sm ${
                  selected ? "border-blue/50 bg-ink text-blue" : "border-white/15 bg-ink text-mist"
                }`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-4 block text-sm leading-snug font-medium text-paper">{stage.label}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-mist">Select a stage. Arrow keys move across the pipeline.</p>
      <div
        id="rag-panel"
        role="tabpanel"
        aria-labelledby={`rag-tab-${active.id}`}
        className="surface mt-5 p-6 sm:p-8"
      >
        <p className="text-[0.72rem] font-medium tracking-[0.18em] text-blue uppercase">
          Stage {String(activeIndex + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 text-2xl font-medium tracking-[-0.03em] text-paper">{active.label}</h3>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-body">{active.summary}</p>
        <p className="mt-5 text-sm text-mist">
          <span className="font-medium text-paper">Leaves this stage as </span>
          {active.handoff}
        </p>
        <h4 className="mt-6 text-[0.72rem] font-medium tracking-[0.18em] text-mist uppercase">In production</h4>
        <ul className="mt-3 space-y-2.5">
          {active.notes.map((note) => (
            <li key={note} className="flex gap-3 text-sm leading-relaxed text-body">
              <span className="mt-2 size-1 flex-none rounded-full bg-violet" aria-hidden="true" />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
