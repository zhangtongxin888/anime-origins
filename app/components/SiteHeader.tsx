import Link from "next/link";
import { navItems } from "../../lib/site-content";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" href="/" aria-label="Anime Origins Guide home">
          <span className="brand-mark" aria-hidden="true">AO</span>
          <span>
            <strong>Anime Origins</strong>
            <small>Beginner Guide</small>
          </span>
        </Link>
        <nav aria-label="Main navigation">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
