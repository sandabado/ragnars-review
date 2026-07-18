import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../components";
import { articles } from "../data";

export const metadata: Metadata = { title: "Search", description: "Search the Ragnar’s Review editorial index." };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();
  const matches = query ? articles.filter((article) => [article.title, article.excerpt, article.column, article.author, ...article.tags].join(" ").toLowerCase().includes(query)) : [];
  return <main id="main"><PageIntro eyebrow="The index" title="Search" description="Search titles, columns, authors, subjects, and the launch dossier." /><section className="search-page shell"><form action="/search"><label htmlFor="search-query">Search the publication</label><div><input id="search-query" name="q" defaultValue={q} placeholder="Sandabado, 528Hz, acoustics…" /><button type="submit">Search</button></div></form>{query && <div className="search-results"><p>{matches.length} {matches.length === 1 ? "result" : "results"} for “{q}”</p>{matches.map((article) => <Link href={article.href} key={article.slug}><span>{article.column} · {article.statusLabel}</span><h2>{article.title}</h2><p>{article.excerpt}</p></Link>)}</div>}</section></main>;
}
