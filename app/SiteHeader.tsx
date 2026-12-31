import Link from "next/link";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import { navItems, projectFormHref } from "./site";

export default function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="siteHeader container">
      <Link className="brand" href="/" aria-label="Juntando Pixels, inicio">
        <Logo />
      </Link>
      <nav className="desktopNav" aria-label="Navegación principal">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            aria-current={item.href === current ? "page" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <Link className="headerCta" href={projectFormHref}>
        Contanos tu idea
      </Link>
      <MobileMenu items={navItems} />
    </header>
  );
}
