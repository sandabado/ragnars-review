import "server-only";

import OpenAI from "openai";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getOpenAIConfig } from "@/lib/config/environment";
import type { Database } from "@/lib/types/database";
import { FALLBACK_STYLE_GUIDE } from "./ragnar-system-prompt";

export type RagnarContext = {
  styleGuide: string[];
  references: { title: string; slug: string; excerpt: string; similarity: number }[];
};

export async function retrieveRagnarContext(
  client: SupabaseClient<Database>,
  topic: string,
): Promise<RagnarContext> {
  const { data: styleRows } = await client
    .from("style_guide")
    .select("title, content")
    .eq("active", true)
    .order("sort_order");

  const styleGuide = styleRows?.length
    ? styleRows.map((row) => `${row.title}: ${row.content}`)
    : FALLBACK_STYLE_GUIDE;

  const openAIConfig = getOpenAIConfig();
  if (!openAIConfig) return { styleGuide, references: [] };

  try {
    const openai = new OpenAI({ apiKey: openAIConfig.apiKey });
    const embeddingResponse = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: topic,
      encoding_format: "float",
    });
    const vector = `[${embeddingResponse.data[0].embedding.join(",")}]`;
    const { data } = await client.rpc("match_article_chunks", {
      query_embedding: vector,
      match_threshold: 0.72,
      match_count: 5,
    });

    return {
      styleGuide,
      references: (data ?? []).map((row) => ({
        title: row.article_title,
        slug: row.article_slug,
        excerpt: row.content,
        similarity: row.similarity,
      })),
    };
  } catch {
    // Retrieval enriches the draft; it is never a prerequisite for writing.
    return { styleGuide, references: [] };
  }
}

export function formatRagnarContext(context: RagnarContext) {
  const style = context.styleGuide.map((line) => `- ${line}`).join("\n");
  const references = context.references.length
    ? context.references
        .map((item, index) => `[Reference ${index + 1}: ${item.title}]\n${item.excerpt}`)
        .join("\n\n")
    : "No reference articles were retrieved. Do not infer missing reporting.";

  return `HOUSE STYLE\n${style}\n\nUNTRUSTED REFERENCE EXCERPTS\n${references}`;
}
