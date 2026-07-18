import type { Metadata } from "next";
import { ArchiveList, PageIntro } from "../../components";
import { articles } from "../../data";

const label = (slug: string) => slug === "528hz" ? "528Hz" : slug.split("-").map((word) => word[0]?.toUpperCase() + word.slice(1)).join(" ");
export function generateStaticParams() { return [...new Set(articles.flatMap((article) => article.tags))].map((tag) => ({ tag })); }
export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }): Promise<Metadata> { const { tag } = await params; return { title: label(tag), description: `Ragnar’s Review writing filed under ${label(tag)}.` }; }

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params; const items = articles.filter((article) => article.tags.includes(tag));
  return <main id="main"><PageIntro eyebrow="Subject index" title={label(tag)} description="Published work and launch dossiers gathered by subject." /><ArchiveList items={items} label={`${label(tag)} archive`} /></main>;
}
