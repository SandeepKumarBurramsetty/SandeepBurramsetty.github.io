import { portfolio } from "../data/portfolio";
import { publicUrl } from "../lib/publicUrl";
import { Container } from "./Container";
import { IconArrow, IconDownload, IconGitHub, IconLinkedIn } from "./Icons";
import { TopologyField } from "./TopologyField";

export function Hero() {
  const { profile, cta } = portfolio;
  const lines = profile.headlineLines;

  return (
    <section id="top" className="relative min-h-svh">
      <div className="absolute inset-0 overflow-hidden">
        <TopologyField />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(8,10,15,0.94)_0%,rgba(8,10,15,0.82)_36%,rgba(8,10,15,0.28)_68%,rgba(8,10,15,0.5)_100%),linear-gradient(180deg,rgba(8,10,15,0.35)_0%,transparent_20%,transparent_76%,#080a0f_100%)] max-md:bg-[linear-gradient(180deg,rgba(8,10,15,0.72)_0%,rgba(8,10,15,0.88)_42%,#080a0f_100%)]"
        aria-hidden="true"
      />
      <Container className="relative z-10 flex min-h-svh flex-col pt-24 pb-8">
        <div className="my-auto max-w-4xl">
          <p className="enter font-serif text-[1.7rem] leading-none text-paper sm:text-[2rem]">
            {profile.name}
          </p>
          <p className="enter enter-1 mt-5 flex max-w-xl items-start gap-2.5 rounded-2xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-left text-[0.84rem] leading-snug text-body backdrop-blur-md sm:inline-flex sm:rounded-full">
            <span className="status-dot mt-1.5" aria-hidden="true" />
            <span>{profile.title}</span>
          </p>
          <h1
            className="enter enter-2 mt-7 text-[clamp(2.35rem,6.4vw,5rem)] leading-[0.98] font-medium tracking-[-0.045em] text-paper"
            aria-label={profile.headline}
          >
            <span className="block text-balance">{lines.before}</span>
            <span className="text-gradient mt-1 block font-serif text-[1.05em] font-normal tracking-[-0.025em] italic">
              {lines.emphasis}
            </span>
            <span className="mt-1 block text-balance">{lines.after}</span>
          </h1>
          <p className="enter enter-3 mt-6 max-w-xl text-lg leading-relaxed text-body">{profile.heroSupport}</p>
          <p className="enter enter-3 mt-3 max-w-xl text-base leading-relaxed text-mist">{profile.heroIntro}</p>
          <div className="enter enter-4 mt-8 flex flex-wrap gap-3">
            <a className="btn btn-primary" href={cta.primaryHref}>
              {cta.primaryLabel}
              <IconArrow className="arrow size-4" />
            </a>
            <a className="btn btn-ghost" href={publicUrl(profile.resumeUrl)} download={profile.resumeDownloadName}>
              <IconDownload />
              {cta.secondaryLabel}
            </a>
          </div>
          <div className="enter enter-5 mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <a
              className="inline-flex items-center gap-2 text-mist transition-colors hover:text-paper"
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconGitHub />
              GitHub
            </a>
            <a
              className="inline-flex items-center gap-2 text-mist transition-colors hover:text-paper"
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconLinkedIn />
              LinkedIn
            </a>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-5 text-sm text-mist sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <p>{profile.currentLine}</p>
          <p>{profile.heroMeta}</p>
        </div>
      </Container>
    </section>
  );
}
