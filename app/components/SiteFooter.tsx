import Link from "next/link";
import { ROBLOX_URL, VERIFIED_ON } from "../../lib/site-content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="footer-title">Anime Origins Guide</p>
          <p className="footer-copy">
            An independent, fact-checked beginner resource. Not affiliated with
            Origins Project, Roblox, or the game&apos;s developers.
          </p>
        </div>
        <div className="footer-links">
          <Link href="/guides/getting-started">Start here</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/glossary">Glossary</Link>
          <Link href="/sources">Sources</Link>
          <a href={ROBLOX_URL} rel="noreferrer">Official game listing</a>
        </div>
        <p className="fact-date">Core facts last checked {VERIFIED_ON}</p>
      </div>
    </footer>
  );
}
