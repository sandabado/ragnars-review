import Link from "next/link";
import type { CSSProperties } from "react";
import { articles, columns, type Article, type ColumnSlug } from "./data";

export function RagnarMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact ? "ragnar-mark ragnar-mark-compact" : "ragnar-mark"} aria-hidden="true">
      <span>R</span>
    </span>
  );
}

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="brand" href="/" aria-label="Ragnar’s Review home">
            <RagnarMark compact />
            <span>
              <strong>RAGNAR’S</strong>
              <em>REVIEW</em>
            </span>
          </Link>
          <nav aria-label="Primary navigation">
            <Link href="/reviews">Reviews</Link>
            <Link href="/standing-wave">Standing Wave</Link>
            <Link href="/transmission">Transmission</Link>
            <Link href="/blueprint">Blueprint</Link>
            <Link href="/from-the-node">Node</Link>
            <Link href="/about">Manifesto</Link>
          </nav>
          <div className="header-actions"><Link className="header-search" href="/search">Search</Link><Link className="header-subscribe" href="/subscribe">Subscribe <span aria-hidden="true">↗</span></Link></div>
          <details className="mobile-nav">
            <summary aria-label="Open navigation">Menu</summary>
            <div>
              <Link href="/reviews">Reviews</Link><Link href="/standing-wave">Standing Wave</Link><Link href="/transmission">Transmission</Link><Link href="/blueprint">Blueprint</Link><Link href="/from-the-node">From the Node</Link><Link href="/about">Manifesto</Link>
            </div>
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
          <p>Whatever the Greater Good Demands.</p>
        </div>
        <div className="footer-links">
          <div>
            <p>Publication</p>
            <Link href="/reviews">Reviews</Link>
            <Link href="/standing-wave">Standing Wave</Link>
            <Link href="/about">Manifesto</Link>
            <Link href="/subscribe">Subscribe</Link>
            <Link href="/ethics-policy">Ethics</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/contact">Contact</Link>
            <a href="/feed">RSS</a>
          </div>
          <div>
            <p>Constellation</p>
            <a href="https://wholebody.earth/store">Store</a>
            <a href="https://wholebody.earth/live">Live</a>
            <a href="https://wholebody.earth/codex">Codex</a>
            <a href="https://wholebody.earth/join">Become a Framer</a>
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

export function ColumnBadge({ slug, label }: { slug: ColumnSlug; label: string }) {
  const column = columns.find((item) => item.slug === slug);
  return <span className="column-badge" style={{ "--accent": column?.accent ?? "#6d4aff" } as CSSProperties}>{label}</span>;
}

export function StoryCard({ article, size = "compact" }: { article: Article; size?: "compact" | "secondary" }) {
  return (
    <article className={`story-card story-card-${size}`} style={{ "--accent": article.accent } as CSSProperties}>
      <Link className={`story-visual visual-${article.visual}`} href={article.href} aria-label={`Read ${article.title}`}>
        <span aria-hidden="true">{article.columnSlug === "standing-wave" ? "528" : article.columnSlug === "blueprint" ? "↗" : article.columnSlug === "from-the-node" ? "N" : "R"}</span>
      </Link>
      <div className="story-body">
        <div className="story-meta"><ColumnBadge slug={article.columnSlug} label={article.column} /><span>{article.statusLabel}</span></div>
        <h3><Link href={article.href}>{article.title}</Link></h3>
        {size === "secondary" && <p>{article.excerpt}</p>}
        <div className="story-byline">By {article.author} · {article.read}</div>
      </div>
    </article>
  );
}

export function CrossPromo() {
  const links = [
    ["Hear it", "Music & editions", "https://wholebody.earth/store"],
    ["Go deep", "The living codex", "https://wholebody.earth/codex"],
    ["Live it", "Gatherings & retreats", "https://wholebody.earth/live"],
    ["Build it", "Become a Framer", "https://wholebody.earth/join"],
  ] as const;
  return (
    <section className="crosspromo" aria-labelledby="crosspromo-title">
      <div className="shell">
        <p className="eyebrow" id="crosspromo-title">Powered by the Living Earth Constellation</p>
        <div className="crosspromo-grid">
          {links.map(([title, subtitle, href]) => <a href={href} key={title}><strong>{title}</strong><span>{subtitle}</span><em aria-hidden="true">↗</em></a>)}
        </div>
      </div>
    </section>
  );
}

export function ColumnLanding({ slug, eyebrow, title, description }: { slug: ColumnSlug; eyebrow: string; title: string; description: string }) {
  const items = articles.filter((article) => article.columnSlug === slug);
  return (
    <main id="main">
      <PageIntro eyebrow={eyebrow} title={title} description={description} />
      <section className="column-landing shell">
        <div className={`column-emblem column-emblem-${slug}`} aria-hidden="true"><span>{slug === "standing-wave" ? "528" : slug === "blueprint" ? "B" : slug === "transmission" ? "T" : slug === "from-the-node" ? "N" : "R"}</span></div>
        <div className="column-feed">
          {items.length > 0 ? items.map((article) => <StoryCard article={article} size="secondary" key={article.slug} />) : <p className="empty-state">The first dispatch is being prepared.</p>}
        </div>
      </section>
    </main>
  );
}

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="page-intro shell">
      <p className="eyebrow">{eyebrow}</p>
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
