import { portfolio } from "../data/portfolio";
import { publicUrl } from "../lib/publicUrl";
import { Container } from "./Container";
import { IconArrow, IconDownload, IconGitHub, IconLinkedIn } from "./Icons";
import { TopologyField } from "./TopologyField";

export function Hero() {
  const { profile, cta } = portfolio;
  const lines = profile.headlineLines;

  return (
    <section id="top" className="relative">
      <div className="absolute inset-0 overflow-hidden">
        <TopologyField />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(244,248,252,0.94)_0%,rgba(244,248,252,0.84)_46%,rgba(244,248,252,0.35)_100%)]"
        aria-hidden="true"
      />
      <Container className="relative z-10 pt-20 pb-8 md:pt-24 md:pb-10">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
          <div className="max-w-3xl">
            <p className="enter font-serif text-[1.65rem] leading-none text-paper sm:text-[1.85rem]">
              {profile.name}
            </p>
            <p className="enter enter-1 mt-4 flex max-w-xl items-start gap-2.5 rounded-2xl border border-line bg-white px-3.5 py-2 text-left text-[0.84rem] leading-snug text-body shadow-sm sm:inline-flex sm:rounded-full">
              <span className="status-dot mt-1.5" aria-hidden="true" />
              <span>{profile.title}</span>
            </p>
            <h1
              className="enter enter-2 mt-4 text-[clamp(2.05rem,4.4vw,3.55rem)] leading-[1.02] font-medium tracking-[-0.04em] text-paper"
              aria-label={profile.headline}
            >
              <span className="block text-balance">{lines.before}</span>
              <span className="text-gradient mt-1 block font-serif text-[1.04em] font-normal tracking-[-0.02em] italic">
                {lines.emphasis}
              </span>
              <span className="mt-1 block text-balance">{lines.after}</span>
            </h1>
            <p className="enter enter-3 mt-4 max-w-xl text-base leading-relaxed text-body sm:text-lg">
              {profile.heroSupport}
            </p>
            <p className="enter enter-3 mt-2 max-w-xl text-sm leading-relaxed text-mist sm:text-base">
              {profile.heroIntro}
            </p>
            <div className="enter enter-4 mt-5 flex flex-wrap gap-3">
              <a className="btn btn-primary" href={cta.primaryHref}>
                {cta.primaryLabel}
                <IconArrow className="arrow size-4" />
              </a>
              <a className="btn btn-ghost" href={publicUrl(profile.resumeUrl)} download={profile.resumeDownloadName}>
                <IconDownload />
                {cta.secondaryLabel}
              </a>
            </div>
            <div className="enter enter-5 mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a
                className="inline-flex items-center gap-2 text-mist transition-colors hover:text-blue"
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconGitHub />
                GitHub
              </a>
              <a
                className="inline-flex items-center gap-2 text-mist transition-colors hover:text-blue"
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconLinkedIn />
                LinkedIn
              </a>
            </div>
          </div>
          <figure className="enter mx-auto w-full max-w-[240px] lg:max-w-none">
            <div className="portrait-frame">
              <img
                src={publicUrl(profile.portraitSrc)}
                alt={`Studio portrait of ${profile.name}`}
                width={366}
                height={468}
              />
            </div>
          </figure>
        </div>
        <div className="mt-6 flex flex-col gap-2 border-t border-line pt-4 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>{profile.currentLine}</p>
          <p>{profile.heroMeta}</p>
        </div>
      </Container>
    </section>
  );
}
