"use client";

export type VerdictResult = {
  verdict: string;
  rationale: string;
  craft: number;
  consequence: number;
  continuance: number;
  cautions: string[];
};

export function AiPanel({
  status,
  output,
  error,
  verdict,
  onInsert,
  onReplace,
  onClear,
}: {
  status: "idle" | "generating" | "complete" | "error";
  output: string;
  error: string;
  verdict: VerdictResult | null;
  onInsert: () => void;
  onReplace: () => void;
  onClear: () => void;
}) {
  return (
    <aside className="ai-panel" aria-live="polite">
      <div className="ai-panel-head">
        <div><span className="ai-status-light" data-status={status} /><p>Ragnar Voice Engine</p></div>
        <em>{status === "generating" ? "Drafting" : status === "complete" ? "Awaiting editor" : status}</em>
      </div>

      {!output && !verdict && !error && (
        <div className="ai-panel-empty">
          <strong>The machine does not publish.</strong>
          <p>Generate or revise language here, examine it, then choose what enters the article.</p>
        </div>
      )}
      {error && <div className="ai-panel-error"><strong>Voice Engine unavailable</strong><p>{error}</p></div>}
      {output && <div className="ai-output"><pre>{output}</pre>{status === "generating" && <span className="ai-caret" />}</div>}
      {verdict && (
        <div className="ai-verdict">
          <span>Proposed verdict</span><strong>{verdict.verdict}</strong><p>{verdict.rationale}</p>
          <dl>
            <div><dt>Craft</dt><dd>{verdict.craft}</dd></div>
            <div><dt>Consequence</dt><dd>{verdict.consequence}</dd></div>
            <div><dt>Continuance</dt><dd>{verdict.continuance}</dd></div>
          </dl>
          {verdict.cautions.length > 0 && <ul>{verdict.cautions.map((item) => <li key={item}>{item}</li>)}</ul>}
        </div>
      )}
      {(output || verdict || error) && status !== "generating" && (
        <div className="ai-panel-actions">
          {output && <><button type="button" onClick={onInsert}>Insert at cursor</button><button type="button" onClick={onReplace}>Replace draft</button></>}
          <button type="button" onClick={onClear}>Clear</button>
        </div>
      )}
    </aside>
  );
}
