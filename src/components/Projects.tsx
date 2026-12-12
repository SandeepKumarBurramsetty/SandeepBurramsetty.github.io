import { portfolio } from "../data/portfolio";
import { visibleMeasuredImpact } from "../lib/placeholders";
import { PlaceholderChip } from "./PlaceholderChip";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section copy={portfolio.sections.work}>
      <div className="flex flex-col gap-6">
        {portfolio.projects.map((project, index) => {
          const measured = visibleMeasuredImpact(project.measuredImpact);
          return (
            <article key={project.id} className="surface p-6 transition-colors hover:border-blue/35 sm:p-8 md:p-10">
              <p className="font-serif text-3xl text-blue/90">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 max-w-3xl text-2xl font-medium tracking-[-0.03em] text-paper sm:text-[1.7rem]">
                {project.name}
              </h3>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-body">{project.summary}</p>
              <h4 className="mt-6 text-[0.72rem] font-medium tracking-[0.18em] text-mist uppercase">Technologies</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li key={technology} className="pill">
                    {technology}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div>
                  <h4 className="text-[0.72rem] font-medium tracking-[0.18em] text-mist uppercase">Architecture</h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.architecture.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-body">
                        <span className="mt-2 size-1 flex-none rounded-full bg-blue" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-[0.72rem] font-medium tracking-[0.18em] text-mist uppercase">
                    Business impact
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.impact.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-body">
                        <span className="mt-2 size-1 flex-none rounded-full bg-violet" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {measured ? (
                <div className="mt-8 rounded-xl border border-dashed border-white/20 bg-white/[0.02] px-4 py-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[0.7rem] font-medium tracking-[0.16em] text-mist uppercase">
                      Measured impact
                    </p>
                    <PlaceholderChip value={project.measuredImpact} />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-body">{measured}</p>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
