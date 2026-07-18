import Link from "next/link";
import { BrandLockup, RagnarMark } from "./brand";

const primaryNavigation = [
  ["Reviews", "/reviews"],
  ["Standing Wave", "/standing-wave"],
  ["Transmission", "/transmission"],
  ["Blueprint", "/blueprint"],
  ["Node", "/from-the-node"],
  ["Manifesto", "/about"],
] as const;

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="brand" href="/" aria-label="Ragnar’s Review home">
            <BrandLockup compact />
          </Link>
          <nav aria-label="Primary navigation">
            {primaryNavigation.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
          </nav>
          <div className="header-actions">
            <Link className="header-search" href="/search">Search</Link>
            <Link className="header-subscribe" href="/subscribe">Subscribe <span aria-hidden="true">✦</span></Link>
          </div>
          <details className="mobile-nav">
            <summary aria-label="Open navigation">Menu</summary>
            <div>{primaryNavigation.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}</div>
          </details>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-top">
        <div className="footer-brand">
          <RagnarMark />
          <div><p>Ragnar’s Review</p><span>Whatever the Greater Good Demands.</span></div>
        </div>
        <div className="footer-links">
          <div>
            <p>Publication</p>
            <Link href="/reviews">Reviews</Link><Link href="/standing-wave">Standing Wave</Link>
            <Link href="/about">Manifesto</Link><Link href="/subscribe">Subscribe</Link>
            <Link href="/ethics-policy">Ethics</Link><Link href="/privacy">Privacy</Link>
            <Link href="/contact">Contact</Link><a href="/feed">RSS</a>
          </div>
          <div>
            <p>Constellation</p>
            <a href="https://wholebody.earth/store">Store</a><a href="https://wholebody.earth/live">Live</a>
            <a href="https://wholebody.earth/codex">Codex</a><a href="https://wholebody.earth/join">Become a Framer</a>
          </div>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© 2026 Whole Body Press. All Rights Reserved.</span>
        <span>Powered by the Living Earth Constellation</span>
        <span>ragnars.review</span>
      </div>
      <p className="shell privacy-promise">This site does not track you. We do not sell your data. We protect it.</p>
    </footer>
  );
}
