import { portfolio } from "../data/portfolio";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section copy={portfolio.sections.skills}>
      <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.skills.map((group) => {
          const emphasized = group.id === "ai";
          return (
            <article key={group.id} className="bg-ink-2 p-6 sm:p-7">
              <h3
                className={`text-[0.72rem] font-medium tracking-[0.18em] uppercase ${
                  emphasized ? "text-violet" : "text-mist"
                }`}
              >
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="pill">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
