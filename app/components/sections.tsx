import { articles, type ColumnSlug } from "../data";
import { PageIntro } from "./editorial";
import { StoryCard } from "./story";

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
  const symbol = slug === "standing-wave" ? "528" : slug === "blueprint" ? "B" : slug === "transmission" ? "T" : slug === "from-the-node" ? "N" : "R";
  return (
    <main id="main">
      <PageIntro eyebrow={eyebrow} title={title} description={description} />
      <section className="column-landing shell" data-tone={slug}>
        <div className={`column-emblem column-emblem-${slug}`} aria-hidden="true"><span>{symbol}</span></div>
        <div className="column-feed">{items.length ? items.map((article) => <StoryCard article={article} size="secondary" key={article.slug} />) : <p className="empty-state">The first dispatch is being prepared.</p>}</div>
      </section>
    </main>
  );
}
