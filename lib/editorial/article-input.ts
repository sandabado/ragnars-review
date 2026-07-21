import sanitizeHtml from "sanitize-html";
import type { ArticleDraftInput } from "@/lib/types/editorial";
import { articleColumns, articleStatuses } from "@/lib/types/editorial";

type Result = { ok: true; value: ArticleDraftInput } | { ok: false; message: string };

function boundedText(value: unknown, max: number) {
  return typeof value === "string" ? value.replaceAll("\u0000", "").trim().slice(0, max) : "";
}

export function toSlug(value: string) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export function readingTime(bodyHtml: string) {
  const words = sanitizeHtml(bodyHtml, { allowedTags: [], allowedAttributes: {} })
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 225));
}

export function sanitizeArticleHtml(bodyHtml: string) {
  return sanitizeHtml(bodyHtml, {
    allowedTags: [
      "p", "h2", "h3", "h4", "blockquote", "strong", "em", "s", "ul", "ol", "li",
      "a", "img", "figure", "figcaption", "hr", "br", "code", "pre",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "title", "width", "height"],
    },
    allowedSchemes: ["http", "https", "mailto"],
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }, true),
    },
  });
}

export function validateArticleDraft(input: unknown): Result {
  if (!input || typeof input !== "object") return { ok: false, message: "A JSON article body is required." };
  const body = input as Record<string, unknown>;
  const title = boundedText(body.title, 240);
  const slug = toSlug(boundedText(body.slug, 140) || title);
  const column = boundedText(body.column, 40) as ArticleDraftInput["column"];
  const status = boundedText(body.status, 30) as ArticleDraftInput["status"];

  if (title.length < 4) return { ok: false, message: "Title must contain at least four characters." };
  if (!slug) return { ok: false, message: "A valid slug is required." };
  if (!articleColumns.some((item) => item.value === column)) return { ok: false, message: "Column is invalid." };
  if (!articleStatuses.some((item) => item.value === status)) return { ok: false, message: "Status is invalid." };
  if (status === "scheduled") return { ok: false, message: "Choose a schedule time before setting scheduled status." };

  const featuredImageUrl = boundedText(body.featuredImageUrl, 2_000);
  if (featuredImageUrl && !featuredImageUrl.startsWith("/") && !/^https:\/\//i.test(featuredImageUrl)) {
    return { ok: false, message: "Featured image must be a local path or an HTTPS URL." };
  }

  return {
    ok: true,
    value: {
      title,
      slug,
      deck: boundedText(body.deck, 1_000),
      bodyHtml: sanitizeArticleHtml(boundedText(body.bodyHtml, 250_000)),
      column,
      articleType: boundedText(body.articleType, 50) || "review",
      status,
      featuredImageUrl,
      featuredImageAlt: boundedText(body.featuredImageAlt, 500),
      seoTitle: boundedText(body.seoTitle, 80),
      seoDescription: boundedText(body.seoDescription, 180),
    },
  };
}
