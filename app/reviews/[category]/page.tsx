import type { Metadata } from "next";
import { ArchiveList, PageIntro } from "../../components";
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
  return <main id="main"><PageIntro eyebrow="Review archive" title={title} description={`The ${category} desk: published criticism and clearly labeled work in development.`} /><ArchiveList items={items} label={`${title} review archive`} emptyMessage={`No ${category} reviews are presented as published yet. The desk is open.`} /></main>;
}
