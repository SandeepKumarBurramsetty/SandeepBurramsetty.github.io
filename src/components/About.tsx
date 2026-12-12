import { portfolio } from "../data/portfolio";
import { Section } from "./Section";

export function About() {
  const { profile, focus } = portfolio;

  return (
    <Section copy={portfolio.sections.about}>
      <div className="max-w-3xl space-y-4 text-[1.05rem] leading-7 text-body">
        {profile.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <p className="mt-6 max-w-3xl font-serif text-2xl leading-snug text-paper italic">{profile.aboutBridge}</p>
      <ol className="mt-8 grid list-none gap-x-12 gap-y-6 p-0 sm:grid-cols-2">
        {focus.map((area, index) => (
          <li key={area.title} className="border-t border-line pt-5">
            <p className="font-serif text-lg text-blue">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 text-lg font-medium tracking-[-0.02em] text-paper">{area.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">{area.detail}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
