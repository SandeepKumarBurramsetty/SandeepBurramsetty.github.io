import { portfolio } from "../data/portfolio";
import { publicUrl } from "../lib/publicUrl";
import { Section } from "./Section";

export function About() {
  const { profile, focus } = portfolio;

  return (
    <Section copy={portfolio.sections.about}>
      <div className="grid items-start gap-10 lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-14">
        <figure className="mx-auto w-full max-w-[17.5rem] lg:sticky lg:top-28 lg:mx-0">
          <div className="portrait-frame">
            <img
              src={publicUrl(profile.portraitSrc)}
              alt={`Studio portrait of ${profile.name}`}
              width={332}
              height={430}
            />
          </div>
        </figure>
        <div>
          <div className="max-w-3xl space-y-5 text-[1.05rem] leading-8 text-body">
            {profile.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-8 max-w-3xl font-serif text-2xl leading-snug text-paper italic">{profile.aboutBridge}</p>
        </div>
      </div>
      <ol className="mt-14 grid list-none gap-x-12 gap-y-8 p-0 sm:grid-cols-2">
        {focus.map((area, index) => (
          <li key={area.title} className="border-t border-white/10 pt-5">
            <p className="font-serif text-lg text-blue">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 text-lg font-medium tracking-[-0.02em] text-paper">{area.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">{area.detail}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
