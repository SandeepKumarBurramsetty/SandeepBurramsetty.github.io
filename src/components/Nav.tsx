import { useEffect, useRef, useState } from "react";
import { navItems, portfolio } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";
import { Container } from "./Container";
import { IconClose, IconMenu, Mark } from "./Icons";

const sectionIds = navItems.map((item) => item.id);

export function Nav() {
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const root = menuRef.current;
    if (!root) return;

    const items = () => Array.from(root.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
    items()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = items();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="border-b border-white/10 bg-ink/75 backdrop-blur-xl">
        <Container className="flex h-16 items-center justify-between gap-4">
          <a href="#top" className="flex min-w-0 items-center gap-2.5 text-paper" onClick={close}>
            <Mark />
            <span className="truncate text-sm font-medium tracking-[-0.01em]">{portfolio.profile.name}</span>
          </a>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {navItems.map((item) => {
              const selected = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={selected ? "true" : undefined}
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm transition-colors ${
                    selected ? "text-paper" : "text-mist hover:text-paper"
                  }`}
                >
                  <span
                    className={`size-1 rounded-full ${selected ? "bg-blue" : "bg-transparent"}`}
                    aria-hidden="true"
                  />
                  {item.nav}
                </a>
              );
            })}
          </nav>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-paper md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <IconClose /> : <IconMenu />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </Container>
      </div>
      {open ? (
        <div
          ref={menuRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="fixed inset-x-0 top-16 bottom-0 z-30 border-t border-white/10 bg-ink/95 backdrop-blur-xl md:hidden"
        >
          <nav className="flex flex-col gap-1 px-5 py-6" aria-label="Mobile">
            {navItems.map((item) => {
              const selected = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={selected ? "true" : undefined}
                  onClick={close}
                  className={`rounded-2xl px-4 py-3 text-lg ${selected ? "bg-white/5 text-paper" : "text-body"}`}
                >
                  <span className="mr-3 font-serif text-blue">{item.index}</span>
                  {item.nav}
                </a>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
