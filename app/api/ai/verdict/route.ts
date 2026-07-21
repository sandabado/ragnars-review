import { generateVerdict } from "@/lib/ai/article-generator";
import { formatRagnarContext, retrieveRagnarContext } from "@/lib/ai/context-retriever";
import { isAccessResponse, requireVoiceAccess, safeRequestJson } from "@/lib/ai/route-helpers";
import { validateVerdictRequest } from "@/lib/ai/validation";
import type { Json } from "@/lib/types/database";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const access = await requireVoiceAccess();
  if (isAccessResponse(access)) return access;

  const json = await safeRequestJson(request);
  if (!json.ok) return json.response;
  const parsed = validateVerdictRequest(json.value);
  if (!parsed.ok) return Response.json({ error: parsed.message }, { status: 400 });

  const startedAt = Date.now();
  const context = await retrieveRagnarContext(access.client, parsed.value.draft.slice(0, 500));
  try {
    const result = await generateVerdict(parsed.value.draft, formatRagnarContext(context), request.signal);
    await access.client.from("ai_interactions").insert({
      user_id: access.userId,
      article_id: parsed.value.articleId,
      interaction_type: "verdict",
      request_id: crypto.randomUUID(),
      input_context: { draftLength: parsed.value.draft.length } as Json,
      output_content: JSON.stringify(result.value),
      model_used: access.model,
      duration_ms: Date.now() - startedAt,
      input_tokens: result.inputTokens,
      output_tokens: result.outputTokens,
      approved: false,
    });
    return Response.json(result.value);
  } catch {
    await access.client.from("ai_interactions").insert({
      user_id: access.userId,
      article_id: parsed.value.articleId,
      interaction_type: "verdict",
      request_id: crypto.randomUUID(),
      input_context: { draftLength: parsed.value.draft.length, failed: true } as Json,
      output_content: null,
      model_used: access.model,
      duration_ms: Date.now() - startedAt,
      approved: false,
    });
    return Response.json({ error: "The verdict could not be completed. The draft was not changed." }, { status: 502 });
  }
}
