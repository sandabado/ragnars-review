import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import { getOpenAIConfig } from "@/lib/config/environment";
import { getDashboardAccess } from "@/lib/supabase/server";
import type { Database, Json } from "@/lib/types/database";
import { streamVoiceDraft } from "./article-generator";

type VoiceAccess = {
  client: SupabaseClient<Database>;
  userId: string;
  model: string;
};

export function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

export async function requireVoiceAccess(): Promise<VoiceAccess | Response> {
  const config = getOpenAIConfig();
  if (!config) return jsonError("The Voice Engine is not configured on this environment.", 503);

  const access = await getDashboardAccess();
  if (access.state === "preview") return jsonError("Connect Supabase before using the Voice Engine.", 503);
  if (access.state === "signed-out") return jsonError("Sign in to use the Voice Engine.", 401);
  if (access.state === "forbidden") return jsonError("Editorial access is required.", 403);

  const minuteAgo = new Date(Date.now() - 60_000).toISOString();
  const { count } = await access.client
    .from("ai_interactions")
    .select("id", { count: "exact", head: true })
    .eq("user_id", access.userId)
    .gte("created_at", minuteAgo);
  if ((count ?? 0) >= 8) return jsonError("The Voice Engine is cooling down. Try again in a minute.", 429);

  return { client: access.client, userId: access.userId, model: config.model };
}

export function isAccessResponse(value: VoiceAccess | Response): value is Response {
  return value instanceof Response;
}

export async function safeRequestJson(request: Request) {
  try {
    return { ok: true as const, value: await request.json() };
  } catch {
    return { ok: false as const, response: jsonError("A valid JSON body is required.", 400) };
  }
}

export function createVoiceStreamResponse({
  request,
  access,
  prompt,
  context,
  interactionType,
  inputContext,
  articleId,
}: {
  request: Request;
  access: VoiceAccess;
  prompt: string;
  context: string;
  interactionType: string;
  inputContext: Json;
  articleId?: string;
}) {
  const encoder = new TextEncoder();
  const startedAt = Date.now();
  const requestId = crypto.randomUUID();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let output = "";
      let inputTokens: number | null = null;
      let outputTokens: number | null = null;
      const send = (event: string, value: unknown) => {
        controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(value)}\n\n`));
      };

      try {
        send("ready", { requestId });
        for await (const event of streamVoiceDraft({ prompt, context, signal: request.signal })) {
          if (event.type === "delta") {
            output += event.delta;
            send("token", { token: event.delta });
          } else {
            inputTokens = event.inputTokens;
            outputTokens = event.outputTokens;
          }
        }

        const durationMs = Date.now() - startedAt;
        await access.client.from("ai_interactions").insert({
          user_id: access.userId,
          article_id: articleId,
          interaction_type: interactionType,
          request_id: requestId,
          input_context: inputContext,
          output_content: output,
          model_used: access.model,
          duration_ms: durationMs,
          input_tokens: inputTokens,
          output_tokens: outputTokens,
          approved: false,
        });
        send("complete", { requestId, durationMs, inputTokens, outputTokens });
      } catch {
        await access.client.from("ai_interactions").insert({
          user_id: access.userId,
          article_id: articleId,
          interaction_type: interactionType,
          request_id: requestId,
          input_context: { request: inputContext, failed: true },
          output_content: null,
          model_used: access.model,
          duration_ms: Date.now() - startedAt,
          approved: false,
        });
        send("failure", { requestId, message: "The draft could not be completed. Your existing article was not changed." });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
