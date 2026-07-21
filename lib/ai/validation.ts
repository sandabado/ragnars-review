export const ARTICLE_TYPES = ["review", "interview", "manifesto", "technical", "newsletter"] as const;
export type VoiceArticleType = (typeof ARTICLE_TYPES)[number];

export type GenerateArticleRequest = {
  topic: string;
  articleType: VoiceArticleType;
  artistName?: string;
  tagName?: string;
  notes?: string;
  partialDraft?: string;
  articleId?: string;
};

export type RewriteRequest = {
  selection: string;
  instruction: "rewrite" | "expand" | "tighten";
  surroundingContext?: string;
  articleId?: string;
};

export type VerdictRequest = {
  draft: string;
  articleId?: string;
};

type ValidationResult<T> = { ok: true; value: T } | { ok: false; message: string };

function text(value: unknown, max: number) {
  if (typeof value !== "string") return undefined;
  const normalized = value.replaceAll("\u0000", "").trim();
  return normalized ? normalized.slice(0, max) : undefined;
}

function articleId(value: unknown) {
  const parsed = text(value, 80);
  return parsed && /^[0-9a-f-]{36}$/i.test(parsed) ? parsed : undefined;
}

export function validateGenerateRequest(input: unknown): ValidationResult<GenerateArticleRequest> {
  if (!input || typeof input !== "object") return { ok: false, message: "A JSON request body is required." };
  const body = input as Record<string, unknown>;
  const topic = text(body.topic, 500);
  const articleType = text(body.articleType, 32);

  if (!topic) return { ok: false, message: "Topic is required." };
  if (!articleType || !ARTICLE_TYPES.includes(articleType as VoiceArticleType)) {
    return { ok: false, message: "Article type is invalid." };
  }

  return {
    ok: true,
    value: {
      topic,
      articleType: articleType as VoiceArticleType,
      artistName: text(body.artistName, 200),
      tagName: text(body.tagName, 120),
      notes: text(body.notes, 8_000),
      partialDraft: text(body.partialDraft, 40_000),
      articleId: articleId(body.articleId),
    },
  };
}

export function validateRewriteRequest(input: unknown): ValidationResult<RewriteRequest> {
  if (!input || typeof input !== "object") return { ok: false, message: "A JSON request body is required." };
  const body = input as Record<string, unknown>;
  const selection = text(body.selection, 12_000);
  const instruction = text(body.instruction, 20);
  if (!selection) return { ok: false, message: "Select text to revise." };
  if (!instruction || !(["rewrite", "expand", "tighten"] as string[]).includes(instruction)) {
    return { ok: false, message: "Rewrite instruction is invalid." };
  }

  return {
    ok: true,
    value: {
      selection,
      instruction: instruction as RewriteRequest["instruction"],
      surroundingContext: text(body.surroundingContext, 8_000),
      articleId: articleId(body.articleId),
    },
  };
}

export function validateVerdictRequest(input: unknown): ValidationResult<VerdictRequest> {
  if (!input || typeof input !== "object") return { ok: false, message: "A JSON request body is required." };
  const body = input as Record<string, unknown>;
  const draft = text(body.draft, 50_000);
  if (!draft || draft.length < 200) return { ok: false, message: "A substantive draft is required before generating a verdict." };
  return { ok: true, value: { draft, articleId: articleId(body.articleId) } };
}
