import Link from "next/link";
import { Logo } from "./Logo";

const NAV = [
  { href: "/services/", label: "Services" },
  { href: "/dorothy/", label: "Dorothy" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label="Via Protego home">
          <Logo />
          <span className="brand-name">Via Protego</span>
        </Link>
        <nav aria-label="Main">
          <ul className="nav">
            {NAV.map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
