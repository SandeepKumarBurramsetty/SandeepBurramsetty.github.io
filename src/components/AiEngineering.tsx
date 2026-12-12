import { portfolio } from "../data/portfolio";
import { RagPipeline } from "./RagPipeline";
import { Section } from "./Section";

export function AiEngineering() {
  return (
    <Section copy={portfolio.sections.ai}>
      <RagPipeline />
      <ul className="mt-14 divide-y divide-white/10 border-y border-white/10">
        {portfolio.ai.topics.map((topic) => (
          <li key={topic.title} className="grid gap-2 py-6 md:grid-cols-[minmax(0,16rem)_1fr] md:items-baseline md:gap-10">
            <h3 className="text-base font-medium tracking-[-0.02em] text-paper">{topic.title}</h3>
            <p className="text-sm leading-relaxed text-body md:text-base">{topic.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
