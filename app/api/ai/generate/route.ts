import { buildArticlePrompt } from "@/lib/ai/article-generator";
import { formatRagnarContext, retrieveRagnarContext } from "@/lib/ai/context-retriever";
import { createVoiceStreamResponse, isAccessResponse, requireVoiceAccess, safeRequestJson } from "@/lib/ai/route-helpers";
import { validateGenerateRequest } from "@/lib/ai/validation";
import type { Json } from "@/lib/types/database";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const access = await requireVoiceAccess();
  if (isAccessResponse(access)) return access;

  const json = await safeRequestJson(request);
  if (!json.ok) return json.response;
  const parsed = validateGenerateRequest(json.value);
  if (!parsed.ok) return Response.json({ error: parsed.message }, { status: 400 });

  const ragnarContext = await retrieveRagnarContext(access.client, parsed.value.topic);
  return createVoiceStreamResponse({
    request,
    access,
    prompt: buildArticlePrompt(parsed.value),
    context: formatRagnarContext(ragnarContext),
    interactionType: "generate",
    inputContext: parsed.value as unknown as Json,
    articleId: parsed.value.articleId,
  });
}
