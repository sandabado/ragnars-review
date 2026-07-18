import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components";
import { articles } from "../../data";

const categories = ["music", "film", "books", "culture"] as const;
export function generateStaticParams() { return categories.map((category) => ({ category })); }

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  return { title: `${category[0]?.toUpperCase()}${category.slice(1)} Reviews`, description: `${category} criticism from Ragnar’s Review.` };
}

export default async function ReviewCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const title = `${category[0]?.toUpperCase()}${category.slice(1)}`;
  const items = category === "music" ? articles.filter((article) => article.columnSlug === "ragnars-review") : [];
  return <main id="main"><PageIntro eyebrow="Review archive" title={title} description={`The ${category} desk: published criticism and clearly labeled work in development.`} /><section className="archive shell">{items.length ? items.map((item, index) => <article className="archive-item" key={item.slug}><span className="archive-index">{String(index + 1).padStart(2, "0")}</span><div className="archive-copy"><p>{item.statusLabel}</p><h2>{item.title}</h2><span>{item.excerpt}</span></div><div className="archive-meta"><span>By {item.author}</span><Link href={item.href}>↗</Link></div></article>) : <p className="empty-state">No {category} reviews are presented as published yet. The desk is open.</p>}</section></main>;
}
