import { requireEditorialRequest } from "@/lib/editorial/access";
import { readingTime, validateArticleDraft } from "@/lib/editorial/article-input";

export async function GET() {
  const gate = await requireEditorialRequest();
  if ("response" in gate) return gate.response;

  const { data, error } = await gate.access.client
    .from("articles")
    .select("id, title, slug, status, column_name, updated_at")
    .order("updated_at", { ascending: false });
  if (error) return Response.json({ error: "Articles could not be loaded." }, { status: 500 });
  return Response.json({ articles: data });
}

export async function POST(request: Request) {
  const gate = await requireEditorialRequest();
  if ("response" in gate) return gate.response;

  let body: unknown;
  try { body = await request.json(); } catch { return Response.json({ error: "A valid JSON body is required." }, { status: 400 }); }
  const parsed = validateArticleDraft(body);
  if (!parsed.ok) return Response.json({ error: parsed.message }, { status: 400 });

  const draft = parsed.value;
  const { data, error } = await gate.access.client
    .from("articles")
    .insert({
      title: draft.title,
      slug: draft.slug,
      deck: draft.deck || null,
      excerpt: draft.deck || null,
      body_html: draft.bodyHtml,
      column_name: draft.column,
      article_type: draft.articleType,
      status: draft.status,
      featured_image_url: draft.featuredImageUrl || null,
      featured_image_alt: draft.featuredImageAlt || null,
      seo_title: draft.seoTitle || null,
      seo_description: draft.seoDescription || null,
      reading_time_minutes: readingTime(draft.bodyHtml),
      published_at: draft.status === "published" ? new Date().toISOString() : null,
      created_by: gate.access.userId,
      updated_by: gate.access.userId,
    })
    .select("id, slug")
    .single();

  if (error) {
    const status = error.code === "23505" ? 409 : 500;
    return Response.json({ error: status === 409 ? "That slug is already in use." : "The article could not be saved." }, { status });
  }
  return Response.json({ article: data }, { status: 201 });
}
