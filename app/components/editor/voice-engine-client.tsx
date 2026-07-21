"use client";

import { useState } from "react";

export function VoiceEngineClient({ preview }: { preview: boolean }) {
  const [topic, setTopic] = useState("");
  const [articleType, setArticleType] = useState("review");
  const [notes, setNotes] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<"idle" | "generating" | "complete" | "error">("idle");
  const [error, setError] = useState("");

  const generate = async () => {
    setOutput(""); setError(""); setStatus("generating");
    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, articleType, notes }),
      });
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
          if (event === "token" && payload.token) setOutput((current) => current + payload.token);
          if (event === "failure") throw new Error(payload.message ?? "The Voice Engine could not complete the draft.");
        }
        if (done) break;
      }
      setStatus("complete");
    } catch (caught) {
      setStatus("error");
      setError(caught instanceof Error ? caught.message : "The Voice Engine request failed.");
    }
  };

  return (
    <div className="voice-console">
      <section className="voice-console-input">
        <div className="voice-console-number">01</div>
        <div><p className="eyebrow">Assignment</p><h2>Define the field.</h2></div>
        <label><span>Article type</span><select value={articleType} onChange={(event) => setArticleType(event.target.value)}><option value="review">Review</option><option value="interview">Interview</option><option value="manifesto">Manifesto</option><option value="technical">Technical analysis</option><option value="newsletter">Dispatch</option></select></label>
        <label><span>Topic or working headline</span><input value={topic} onChange={(event) => setTopic(event.target.value)} placeholder="What must the article examine?" /></label>
        <label><span>Editor notes</span><textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={10} placeholder="Facts, observations, tensions, source notes. The engine will not invent what is absent." /></label>
        <button type="button" disabled={status === "generating" || topic.trim().length < 3} onClick={generate}>{status === "generating" ? "Drafting…" : preview ? "Test configuration" : "Begin draft"}<span>→</span></button>
      </section>
      <section className="voice-console-output">
        <div className="voice-console-output-head"><div><span className="ai-status-light" data-status={status} /><p>Draft channel</p></div><em>{status}</em></div>
        {preview && status === "idle" && <div className="voice-console-placeholder"><strong>Provider-safe preview</strong><p>Connect Supabase and OpenAI in Settings. Until then, no request leaves this application.</p></div>}
        {!preview && status === "idle" && <div className="voice-console-placeholder"><strong>Silence before signal.</strong><p>Give the engine a bounded assignment. Its draft remains outside the article ledger until an editor moves it.</p></div>}
        {error && <div className="ai-panel-error"><strong>Draft channel closed</strong><p>{error}</p></div>}
        {output && <article className="voice-draft"><pre>{output}</pre>{status === "generating" && <span className="ai-caret" />}</article>}
        {status === "complete" && <div className="voice-output-actions"><button type="button" onClick={() => navigator.clipboard.writeText(output)}>Copy draft</button><button type="button" onClick={() => { setOutput(""); setStatus("idle"); }}>Clear channel</button></div>}
      </section>
    </div>
  );
}
