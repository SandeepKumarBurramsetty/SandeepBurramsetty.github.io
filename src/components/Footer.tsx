import { navItems, portfolio } from "../data/portfolio";
import { Container } from "./Container";
import { VisitorCount } from "./VisitorCount";

export function Footer() {
  const { profile, display } = portfolio;

  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-8 py-10 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-medium text-paper">{profile.name}</p>
          <p className="mt-1 max-w-sm text-sm leading-relaxed text-mist">{profile.title}</p>
          <div className="mt-3">
            <VisitorCount />
          </div>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="text-sm text-mist hover:text-paper">
              {item.nav}
            </a>
          ))}
        </nav>
        <p className="text-sm text-mist">© {profile.copyrightYear}</p>
      </Container>
      {display.showPlaceholders ? (
        <Container className="pb-8">
          <p className="text-xs leading-relaxed text-mist">
            Placeholder fields are marked. Edit them in src/data/portfolio.ts, then set display.showPlaceholders to
            false.
          </p>
        </Container>
      ) : null}
    </footer>
  );
}
