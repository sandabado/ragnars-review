"use client";

import type { Editor } from "@tiptap/react";
import { useCallback, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { articleColumns, articleStatuses, type ArticleDraftInput, type EditorialArticle } from "@/lib/types/editorial";
import { toSlug } from "@/lib/editorial/article-input";
import { RichTextEditor } from "./rich-text-editor";
import { AiPanel, type VerdictResult } from "./ai-panel";

type EditorState = ArticleDraftInput;
type StreamStatus = "idle" | "generating" | "complete" | "error";

const blankArticle: EditorState = {
  title: "",
  slug: "",
  deck: "",
  bodyHtml: "",
  column: "ragnars_review",
  articleType: "review",
  status: "draft",
  featuredImageUrl: "",
  featuredImageAlt: "",
  seoTitle: "",
  seoDescription: "",
};

function fromArticle(article?: EditorialArticle | null): EditorState {
  if (!article) return blankArticle;
  return {
    title: article.title,
    slug: article.slug,
    deck: article.deck,
    bodyHtml: article.bodyHtml,
    column: article.column,
    articleType: article.articleType,
    status: article.status,
    featuredImageUrl: article.featuredImageUrl,
    featuredImageAlt: article.featuredImageAlt,
    seoTitle: "",
    seoDescription: "",
  };
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[character] ?? character);
}

function proseToHtml(value: string) {
  return value.split(/\n{2,}/).map((paragraph) => `<p>${escapeHtml(paragraph).replaceAll("\n", "<br>")}</p>`).join("");
}

async function readEventStream(response: Response, onToken: (token: string) => void) {
  if (!response.ok) {
    const payload = await response.json().catch(() => null) as { error?: string } | null;
    throw new Error(payload?.error ?? "The Voice Engine request failed.");
  }
  if (!response.body) throw new Error("The Voice Engine returned no stream.");

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  while (true) {
    const { value, done } = await reader.read();
    buffer += decoder.decode(value ?? new Uint8Array(), { stream: !done });
    const blocks = buffer.split("\n\n");
    buffer = blocks.pop() ?? "";
    for (const block of blocks) {
      const event = block.match(/^event: (.+)$/m)?.[1];
      const data = block.match(/^data: (.+)$/m)?.[1];
      if (!data) continue;
      const payload = JSON.parse(data) as { token?: string; message?: string };
      if (event === "token" && payload.token) onToken(payload.token);
      if (event === "failure") throw new Error(payload.message ?? "The Voice Engine could not complete the draft.");
    }
    if (done) break;
  }
}

export function ArticleEditor({ article, preview }: { article?: EditorialArticle | null; preview: boolean }) {
  const router = useRouter();
  const [draft, setDraft] = useState(() => fromArticle(article));
  const [editor, setEditor] = useState<Editor | null>(null);
  const [slugTouched, setSlugTouched] = useState(Boolean(article));
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [saveMessage, setSaveMessage] = useState("");
  const [aiStatus, setAiStatus] = useState<StreamStatus>("idle");
  const [aiOutput, setAiOutput] = useState("");
  const [aiError, setAiError] = useState("");
  const [verdict, setVerdict] = useState<VerdictResult | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const isExisting = Boolean(article && !article.id.startsWith("preview-"));

  const wordCount = useMemo(() => {
    const text = draft.bodyHtml.replace(/<[^>]+>/g, " ").replaceAll("&nbsp;", " ").trim();
    return text ? text.split(/\s+/).length : 0;
  }, [draft.bodyHtml]);

  const setField = <K extends keyof EditorState>(field: K, value: EditorState[K]) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const onTitleChange = (title: string) => {
    setDraft((current) => ({ ...current, title, slug: slugTouched ? current.slug : toSlug(title) }));
  };

  const onEditorReady = useCallback((value: Editor | null) => setEditor(value), []);

  const save = async () => {
    if (preview) {
      setSaveState("error");
      setSaveMessage("Connect Supabase in Settings before saving this preview.");
      return;
    }
    setSaveState("saving");
    setSaveMessage("");
    const endpoint = isExisting ? `/api/articles/${article?.id}` : "/api/articles";
    const response = await fetch(endpoint, {
      method: isExisting ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draft),
    });
    const payload = await response.json().catch(() => null) as { error?: string; article?: { id: string } } | null;
    if (!response.ok) {
      setSaveState("error");
      setSaveMessage(payload?.error ?? "The article could not be saved.");
      return;
    }
    setSaveState("saved");
    setSaveMessage("Draft saved to the editorial ledger.");
    if (!isExisting && payload?.article?.id) router.replace(`/dashboard/articles/${payload.article.id}/edit`);
    router.refresh();
  };

  const runStream = async (endpoint: string, body: Record<string, unknown>) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setAiOutput(""); setAiError(""); setVerdict(null); setAiStatus("generating");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      await readEventStream(response, (token) => setAiOutput((current) => current + token));
      setAiStatus("complete");
    } catch (error) {
      if (controller.signal.aborted) return;
      setAiStatus("error");
      setAiError(error instanceof Error ? error.message : "The Voice Engine request failed.");
    }
  };

  const generate = () => runStream("/api/ai/generate", {
    topic: draft.title || draft.deck,
    articleType: draft.articleType,
    notes: draft.deck,
    partialDraft: editor?.getText() || undefined,
    articleId: isExisting ? article?.id : undefined,
  });

  const rewrite = (instruction: "rewrite" | "expand" | "tighten") => {
    if (!editor) return;
    const { from, to } = editor.state.selection;
    const selection = editor.state.doc.textBetween(from, to, "\n");
    if (!selection.trim()) {
      setAiStatus("error"); setAiError("Select a passage in the article before requesting a revision.");
      return;
    }
    runStream("/api/ai/rewrite", { selection, instruction, surroundingContext: editor.getText().slice(0, 8_000), articleId: isExisting ? article?.id : undefined });
  };

  const generateArticleVerdict = async () => {
    const text = editor?.getText() ?? "";
    setAiOutput(""); setAiError(""); setVerdict(null); setAiStatus("generating");
    try {
      const response = await fetch("/api/ai/verdict", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ draft: text, articleId: isExisting ? article?.id : undefined }) });
      const payload = await response.json() as VerdictResult & { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "The verdict request failed.");
      setVerdict(payload); setAiStatus("complete");
    } catch (error) {
      setAiStatus("error"); setAiError(error instanceof Error ? error.message : "The verdict request failed.");
    }
  };

  const insertOutput = (replace = false) => {
    if (!editor || !aiOutput) return;
    const html = proseToHtml(aiOutput);
    if (replace) editor.commands.setContent(html);
    else editor.chain().focus().insertContent(html).run();
  };

  return (
    <div className="article-editor-layout">
      <section className="article-editor-main">
        <header className="article-editor-header">
          <div><p className="eyebrow">{isExisting ? "Article / Edit" : "Article / New dossier"}</p><h1>{draft.title || "Untitled article"}</h1></div>
          <div className="article-save-actions">
            <span data-state={saveState}>{saveMessage || `${wordCount} words · ${Math.max(1, Math.ceil(wordCount / 225))} min read`}</span>
            <button type="button" disabled={saveState === "saving"} onClick={save}>{saveState === "saving" ? "Saving…" : preview ? "Preview only" : "Save article"}</button>
          </div>
        </header>

        <div className="article-editor-fields">
          <label className="field-wide"><span>Headline</span><input value={draft.title} onChange={(event) => onTitleChange(event.target.value)} placeholder="Name the signal clearly" /></label>
          <label><span>Slug</span><input value={draft.slug} onChange={(event) => { setSlugTouched(true); setField("slug", toSlug(event.target.value)); }} placeholder="article-slug" /></label>
          <label><span>Article type</span><select value={draft.articleType} onChange={(event) => setField("articleType", event.target.value)}><option value="review">Review</option><option value="interview">Interview</option><option value="manifesto">Manifesto</option><option value="technical">Technical</option><option value="newsletter">Newsletter</option></select></label>
          <label><span>Editorial desk</span><select value={draft.column} onChange={(event) => setField("column", event.target.value as EditorState["column"])}>{articleColumns.map((item) => <option value={item.value} key={item.value}>{item.label}</option>)}</select></label>
          <label><span>Status</span><select value={draft.status} onChange={(event) => setField("status", event.target.value as EditorState["status"])}>{articleStatuses.filter((item) => item.value !== "scheduled").map((item) => <option value={item.value} key={item.value}>{item.label}</option>)}</select></label>
          <label className="field-wide"><span>Standfirst</span><textarea value={draft.deck} onChange={(event) => setField("deck", event.target.value)} rows={3} placeholder="The argument in one clean field of view." /></label>
        </div>

        <div className="ai-toolbar">
          <div><span>R</span><p>Voice Engine</p></div>
          <button type="button" onClick={generate}>Generate article</button>
          <button type="button" onClick={() => rewrite("rewrite")}>Rewrite selection</button>
          <button type="button" onClick={() => rewrite("tighten")}>Tighten</button>
          <button type="button" onClick={() => rewrite("expand")}>Expand</button>
          <button type="button" onClick={generateArticleVerdict}>Test verdict</button>
        </div>

        <RichTextEditor content={draft.bodyHtml} onChange={(bodyHtml) => setField("bodyHtml", bodyHtml)} onReady={onEditorReady} />

        <details className="article-metadata">
          <summary>Media and search metadata</summary>
          <div>
            <label><span>Featured image URL</span><input value={draft.featuredImageUrl} onChange={(event) => setField("featuredImageUrl", event.target.value)} placeholder="/image.jpg or https://…" /></label>
            <label><span>Image alt text</span><input value={draft.featuredImageAlt} onChange={(event) => setField("featuredImageAlt", event.target.value)} /></label>
            <label><span>SEO title</span><input value={draft.seoTitle} onChange={(event) => setField("seoTitle", event.target.value)} maxLength={80} /></label>
            <label><span>SEO description</span><textarea value={draft.seoDescription} onChange={(event) => setField("seoDescription", event.target.value)} maxLength={180} rows={3} /></label>
          </div>
        </details>
      </section>

      <AiPanel status={aiStatus} output={aiOutput} error={aiError} verdict={verdict} onInsert={() => insertOutput(false)} onReplace={() => insertOutput(true)} onClear={() => { setAiOutput(""); setAiError(""); setVerdict(null); setAiStatus("idle"); }} />
    </div>
  );
}
