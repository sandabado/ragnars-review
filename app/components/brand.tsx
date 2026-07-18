export type MarkSize = "compact" | "default" | "hero";

export function RagnarMark({ size = "default" }: { size?: MarkSize }) {
  return (
    <span className={`ragnar-mark ragnar-mark-${size}`} aria-hidden="true">
      <span className="mark-orbit mark-orbit-outer" />
      <span className="mark-orbit mark-orbit-inner" />
      <span className="mark-axis mark-axis-horizontal" />
      <span className="mark-axis mark-axis-vertical" />
      <span className="mark-octahedron"><i /></span>
      <strong>R</strong>
    </span>
  );
}

export function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact ? "brand-lockup brand-lockup-compact" : "brand-lockup"}>
      <RagnarMark size={compact ? "compact" : "default"} />
      <span className="brand-wordmark">
        <strong>Ragnar’s Review</strong>
        <em>Whatever the Greater Good Demands</em>
      </span>
    </span>
  );
}

export function PublisherSignature() {
  return (
    <div className="publisher-signature">
      <div className="publisher-signature-mark" aria-hidden="true">
        <RagnarMark size="hero" />
      </div>
      <div className="publisher-signature-copy">
        <span>Independent cultural criticism · Est. 2026</span>
        <strong>Ragnar’s Review</strong>
        <em>Whatever the Greater Good Demands</em>
      </div>
    </div>
  );
}
