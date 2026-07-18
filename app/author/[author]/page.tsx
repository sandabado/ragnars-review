import type { Metadata } from "next";
import { ArchiveList, PageIntro } from "../../components";
import { articles } from "../../data";

const authors: Record<string, { name: string; role: string }> = { ragnar: { name: "Ragnar", role: "Editorial voice and critic" }, shannon: { name: "Shannon Gawlik", role: "The Transmission" }, hakon: { name: "Hakon Gawlik", role: "The Blueprint" } };
export function generateStaticParams() { return Object.keys(authors).map((author) => ({ author })); }
export async function generateMetadata({ params }: { params: Promise<{ author: string }> }): Promise<Metadata> { const { author } = await params; return { title: authors[author]?.name ?? "Author" }; }

export default async function AuthorPage({ params }: { params: Promise<{ author: string }> }) {
  const { author } = await params; const profile = authors[author] ?? { name: "Author", role: "Contributor" }; const items = articles.filter((article) => article.author.toLowerCase().startsWith(profile.name.split(" ")[0].toLowerCase()));
  return <main id="main"><PageIntro eyebrow={profile.role} title={profile.name} description="Writing, dossiers, and editorial work from the Ragnar’s Review index." /><ArchiveList items={items} label={`${profile.name} archive`} /></main>;
}
