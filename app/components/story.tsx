import Link from "next/link";
import { type Article } from "../data";
import { ColumnBadge, StatusLabel } from "./editorial";

const visualLabel = (article: Article) => article.columnSlug === "standing-wave" ? "528" : article.columnSlug === "blueprint" ? "B" : article.columnSlug === "from-the-node" ? "N" : article.columnSlug === "transmission" ? "T" : "R";

export function StoryCard({ article, size = "compact" }: { article: Article; size?: "compact" | "secondary" }) {
  return (
    <article className={`story-card story-card-${size}`} data-tone={article.columnSlug}>
      <Link className={`story-visual visual-${article.visual}`} href={article.href} aria-label={`Read ${article.title}`}>
        <span aria-hidden="true">{visualLabel(article)}</span>
      </Link>
      <div className="story-body">
        <div className="story-meta"><ColumnBadge slug={article.columnSlug} label={article.column} /><StatusLabel status={article.status}>{article.statusLabel}</StatusLabel></div>
        <h3><Link href={article.href}>{article.title}</Link></h3>
        {size === "secondary" ? <p>{article.excerpt}</p> : null}
        <div className="story-byline">By {article.author} · {article.read}</div>
      </div>
    </article>
  );
}
