import { portfolio } from "../data/portfolio";
import { showExperienceEntry } from "../lib/placeholders";
import { PlaceholderChip } from "./PlaceholderChip";
import { Section } from "./Section";

export function Experience() {
  const entries = portfolio.experience.filter((entry) => showExperienceEntry(entry.placeholder));

  return (
    <Section copy={portfolio.sections.experience}>
      <ol className="relative list-none space-y-8 p-0">
        <span className="absolute top-2 bottom-2 left-[4px] w-px bg-white/10" aria-hidden="true" />
        {entries.map((entry) => (
          <li key={entry.id} className="relative pl-10">
            <span
              className={`absolute top-1.5 left-0 size-[9px] rounded-full ${
                entry.current ? "bg-blue shadow-[0_0_0_4px_rgba(122,162,255,0.16)]" : "bg-mist"
              }`}
              aria-hidden="true"
            />
            <article
              className={`surface p-6 sm:p-8 ${entry.placeholder ? "border-dashed border-white/25" : ""}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                {entry.current ? (
                  <span className="rounded-full bg-blue/15 px-2.5 py-0.5 text-[0.68rem] font-medium tracking-[0.14em] text-blue uppercase">
                    Current
                  </span>
                ) : null}
                {entry.placeholder ? <PlaceholderChip /> : null}
              </div>
              <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-paper">{entry.role}</h3>
              <p className="mt-1 text-base text-body">{entry.company}</p>
              {entry.client ? <p className="mt-1 text-sm text-body">Client: {entry.client}</p> : null}
              {entry.location ? <p className="mt-1 text-sm text-mist">{entry.location}</p> : null}
              <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-mist">
                <span>{entry.dates}</span>
                {entry.placeholder ? null : <PlaceholderChip value={entry.dates} />}
              </p>
              {entry.summary ? <p className="mt-4 max-w-3xl text-sm leading-relaxed text-body">{entry.summary}</p> : null}
              <ul className="mt-5 space-y-2.5">
                {entry.contributions.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-body">
                    <span className="mt-2 size-1 flex-none rounded-full bg-white/40" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
      <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2">
        <div className="bg-ink-2 p-6 sm:p-8">
          <h3 className="text-[0.72rem] font-medium tracking-[0.18em] text-mist uppercase">Education</h3>
          <p className="mt-3 text-lg font-medium tracking-[-0.02em] text-paper">{portfolio.education.school}</p>
          <p className="mt-2 text-base leading-relaxed text-body">{portfolio.education.credential}</p>
          <p className="mt-2 text-sm text-mist">{portfolio.education.detail}</p>
        </div>
        <div className="bg-ink-2 p-6 sm:p-8">
          <h3 className="text-[0.72rem] font-medium tracking-[0.18em] text-mist uppercase">Certifications</h3>
          <ul className="mt-3 space-y-2.5">
            {portfolio.certifications.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-body">
                <span className="mt-2 size-1 flex-none rounded-full bg-blue" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
