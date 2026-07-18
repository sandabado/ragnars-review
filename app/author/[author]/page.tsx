import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../components";
import { articles } from "../../data";

const authors: Record<string, { name: string; role: string }> = { ragnar: { name: "Ragnar", role: "Editorial voice and critic" }, shannon: { name: "Shannon Gawlik", role: "The Transmission" }, hakon: { name: "Hakon Gawlik", role: "The Blueprint" } };
export function generateStaticParams() { return Object.keys(authors).map((author) => ({ author })); }
export async function generateMetadata({ params }: { params: Promise<{ author: string }> }): Promise<Metadata> { const { author } = await params; return { title: authors[author]?.name ?? "Author" }; }

export default async function AuthorPage({ params }: { params: Promise<{ author: string }> }) {
  const { author } = await params; const profile = authors[author] ?? { name: "Author", role: "Contributor" }; const items = articles.filter((article) => article.author.toLowerCase().startsWith(profile.name.split(" ")[0].toLowerCase()));
  return <main id="main"><PageIntro eyebrow={profile.role} title={profile.name} description="Writing, dossiers, and editorial work from the Ragnar’s Review index." /><section className="archive shell">{items.map((item, index) => <article className="archive-item" key={item.slug}><span className="archive-index">{String(index + 1).padStart(2, "0")}</span><div className="archive-copy"><p>{item.column} · {item.statusLabel}</p><h2>{item.title}</h2><span>{item.excerpt}</span></div><div className="archive-meta"><Link href={item.href}>↗</Link></div></article>)}</section></main>;
}
