import type { ReactNode } from "react";
import type { SectionCopy } from "../data/portfolio";
import { Container } from "./Container";

type SectionProps = {
  copy: SectionCopy;
  children: ReactNode;
};

export function Section({ copy, children }: SectionProps) {
  return (
    <section
      id={copy.id}
      aria-labelledby={`${copy.id}-title`}
      className="scroll-mt-20 py-12 md:py-16"
    >
      <Container>
        <header className="mb-8 max-w-3xl md:mb-10">
          <p className="mb-4 flex items-center gap-3 text-[0.72rem] font-medium tracking-[0.22em] text-mist uppercase">
            <span className="font-serif text-base tracking-normal text-blue normal-case">{copy.index}</span>
            <span className="h-px w-8 bg-line" aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h2
            id={`${copy.id}-title`}
            className="max-w-4xl text-[clamp(1.9rem,3.6vw,3.15rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance text-paper"
          >
            {copy.title}
          </h2>
          {copy.lede ? (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">{copy.lede}</p>
          ) : null}
        </header>
        {children}
      </Container>
    </section>
  );
}
