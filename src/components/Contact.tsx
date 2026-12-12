import type { ReactNode } from "react";
import { portfolio } from "../data/portfolio";
import { publicUrl } from "../lib/publicUrl";
import { IconArrow } from "./Icons";
import { PlaceholderChip } from "./PlaceholderChip";
import { Section } from "./Section";

function LinkValue({ value }: { value: string }) {
  if (value.includes("://")) {
    const parts = value.split("/");
    const nodes: ReactNode[] = [];
    parts.forEach((part, index) => {
      nodes.push(<span key={`${part}-${index}`}>{part}</span>);
      if (index < parts.length - 1) {
        nodes.push(
          <span key={`slash-${index}`}>
            /<wbr />
          </span>,
        );
      }
    });
    return <>{nodes}</>;
  }

  const at = value.indexOf("@");
  if (at > 0) {
    return (
      <>
        {value.slice(0, at)}
        <wbr />
        {value.slice(at)}
      </>
    );
  }

  return value;
}

export function Contact() {
  const { profile } = portfolio;
  const links = [
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      action: "Write",
      external: false,
      download: false,
    },
    {
      label: "Phone",
      value: profile.phone,
      href: "tel:+18067019354",
      action: "Call",
      external: false,
      download: false,
    },
    {
      label: "GitHub",
      value: profile.githubUrl,
      href: profile.githubUrl,
      action: "Open",
      external: true,
      download: false,
    },
    {
      label: "LinkedIn",
      value: profile.linkedinUrl,
      href: profile.linkedinUrl,
      action: "Open",
      external: true,
      download: false,
    },
    {
      label: "Resume",
      value: profile.resumeUrl,
      href: publicUrl(profile.resumeUrl),
      action: "Download",
      external: false,
      download: true,
    },
  ];

  return (
    <Section copy={{ ...portfolio.sections.contact, lede: profile.contactNote }}>
      <div className="surface divide-y divide-white/10">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="flex flex-col gap-3 px-5 py-5 transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between sm:px-7"
            {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            {...(link.download ? { download: profile.resumeDownloadName } : {})}
          >
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-[0.72rem] font-medium tracking-[0.18em] text-mist uppercase">{link.label}</span>
                <PlaceholderChip value={link.value} />
              </span>
              <span className="mt-1 block text-base break-words text-paper sm:text-lg">
                <LinkValue value={link.value} />
              </span>
            </span>
            <span className="inline-flex items-center gap-2 text-sm text-mist">
              {link.action}
              <IconArrow className="size-4" />
            </span>
          </a>
        ))}
      </div>
    </Section>
  );
}
