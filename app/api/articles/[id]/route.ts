import { requireEditorialRequest } from "@/lib/editorial/access";
import { readingTime, validateArticleDraft } from "@/lib/editorial/article-input";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: Context) {
  const gate = await requireEditorialRequest();
  if ("response" in gate) return gate.response;
  const { id } = await context.params;

  let body: unknown;
  try { body = await request.json(); } catch { return Response.json({ error: "A valid JSON body is required." }, { status: 400 }); }
  const parsed = validateArticleDraft(body);
  if (!parsed.ok) return Response.json({ error: parsed.message }, { status: 400 });
  const draft = parsed.value;

  const { data, error } = await gate.access.client
    .from("articles")
    .update({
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
      updated_by: gate.access.userId,
    })
    .eq("id", id)
    .select("id, slug")
    .maybeSingle();

  if (error) {
    const status = error.code === "23505" ? 409 : 500;
    return Response.json({ error: status === 409 ? "That slug is already in use." : "The article could not be updated." }, { status });
  }
  if (!data) return Response.json({ error: "Article not found or not editable." }, { status: 404 });
  return Response.json({ article: data });
}

export async function DELETE(_request: Request, context: Context) {
  const gate = await requireEditorialRequest();
  if ("response" in gate) return gate.response;
  if (!(["editor", "admin"] as string[]).includes(gate.access.role)) {
    return Response.json({ error: "Editor access is required to delete an article." }, { status: 403 });
  }
  const { id } = await context.params;
  const { error } = await gate.access.client.from("articles").delete().eq("id", id);
  if (error) return Response.json({ error: "The article could not be deleted." }, { status: 500 });
  return new Response(null, { status: 204 });
}
