import "server-only";

import { articles as staticArticles } from "@/app/data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ArticleRow } from "@/lib/types/database";
import type { EditorialArticle } from "@/lib/types/editorial";

function fromDatabase(row: ArticleRow & { authors: { name: string } | null }): EditorialArticle {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    deck: row.deck ?? row.excerpt ?? "",
    bodyHtml: row.body_html,
    column: row.column_name,
    articleType: row.article_type,
    status: row.status,
    featuredImageUrl: row.featured_image_url ?? "",
    featuredImageAlt: row.featured_image_alt ?? "",
    verdict: row.verdict,
    updatedAt: row.updated_at,
    readingTimeMinutes: row.reading_time_minutes,
    authorName: row.authors?.name ?? "Editorial desk",
  };
}

export function getPreviewArticles(): EditorialArticle[] {
  const columnMap = {
    "ragnars-review": "ragnars_review",
    "standing-wave": "standing_wave",
    transmission: "transmission",
    blueprint: "blueprint",
    "from-the-node": "from_the_node",
  } as const;

  return staticArticles.map((article, index) => ({
    id: `preview-${index + 1}`,
    title: article.title,
    slug: article.slug,
    deck: article.excerpt,
    bodyHtml: "",
    column: columnMap[article.columnSlug],
    articleType: article.read.toLowerCase().includes("interview") ? "interview" : "review",
    status: article.status === "published" ? "published" : article.status === "launch-dossier" ? "in_review" : "draft",
    featuredImageUrl: article.visual === "sandabado" ? "/sandabado-sessions.jpg" : "",
    featuredImageAlt: "",
    verdict: article.verdict?.toLowerCase().replace("it ", "") as EditorialArticle["verdict"] ?? null,
    updatedAt: article.dateISO,
    readingTimeMinutes: 8,
    authorName: article.author,
  }));
}

export async function getEditorialArticles(): Promise<EditorialArticle[]> {
  const client = await createSupabaseServerClient();
  if (!client) return getPreviewArticles();

  const { data, error } = await client
    .from("articles")
    .select("*, authors(name)")
    .order("updated_at", { ascending: false });

  if (error) {
    console.warn(`Editorial database unavailable; using preview ledger: ${error.message}`);
    return getPreviewArticles();
  }
  return (data ?? []).map((row) => fromDatabase(row as ArticleRow & { authors: { name: string } | null }));
}

export async function getEditorialArticle(id: string): Promise<EditorialArticle | null> {
  if (id.startsWith("preview-")) {
    return getPreviewArticles().find((article) => article.id === id) ?? null;
  }

  const client = await createSupabaseServerClient();
  if (!client) return null;

  const { data, error } = await client
    .from("articles")
    .select("*, authors(name)")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.warn(`Editorial article unavailable: ${error.message}`);
    return null;
  }
  return data ? fromDatabase(data as ArticleRow & { authors: { name: string } | null }) : null;
}
