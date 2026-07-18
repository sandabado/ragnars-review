import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components";
import { articles } from "../../data";

const label = (slug: string) => slug === "528hz" ? "528Hz" : slug.split("-").map((word) => word[0]?.toUpperCase() + word.slice(1)).join(" ");
export function generateStaticParams() { return [...new Set(articles.flatMap((article) => article.tags))].map((tag) => ({ tag })); }
export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }): Promise<Metadata> { const { tag } = await params; return { title: label(tag), description: `Ragnar’s Review writing filed under ${label(tag)}.` }; }

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params; const items = articles.filter((article) => article.tags.includes(tag));
  return <main id="main"><PageIntro eyebrow="Subject index" title={label(tag)} description="Published work and launch dossiers gathered by subject." /><section className="archive shell">{items.map((item, index) => <article className="archive-item" key={item.slug}><span className="archive-index">{String(index + 1).padStart(2, "0")}</span><div className="archive-copy"><p>{item.column} · {item.statusLabel}</p><h2>{item.title}</h2><span>{item.excerpt}</span></div><div className="archive-meta"><span>By {item.author}</span><Link href={item.href}>↗</Link></div></article>)}</section></main>;
}
