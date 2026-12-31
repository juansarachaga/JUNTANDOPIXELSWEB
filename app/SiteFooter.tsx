import Logo from "./Logo";
import { contactHref, email, navItems } from "./site";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footerRow">
        <Logo />
        <nav aria-label="Pie de página">
          {[...navItems, { label: "Preguntas", href: "/#preguntas" }].map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <p>
          La Plata, Buenos Aires, Argentina
          <br />
          <a href={contactHref}>{email}</a>
          <br />© {new Date().getFullYear()} Juntando Pixels
        </p>
      </div>
    </footer>
  );
}
