import Link from "next/link";
import type { ReactNode } from "react";
import { type Article, type ColumnSlug } from "../data";

export function ColumnBadge({ slug, label }: { slug: ColumnSlug; label: string }) {
  return <span className="column-badge" data-tone={slug}>{label}</span>;
}

export function StatusLabel({ status, children }: { status: Article["status"]; children: ReactNode }) {
  return <span className="status-label" data-status={status}>{children}</span>;
}

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="page-intro shell">
      <p className="eyebrow">{eyebrow}</p>
      <div><h1>{title}</h1><p>{description}</p></div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description, action, compact = false, id }: { eyebrow: string; title: string; description?: string; action?: ReactNode; compact?: boolean; id?: string }) {
  return (
    <div className={`section-heading${compact ? " section-heading-compact" : ""}`}>
      <div><p className="eyebrow">{eyebrow}</p><h2 id={id}>{title}</h2></div>
      {action ?? (description ? <p>{description}</p> : null)}
    </div>
  );
}

export function SacredDivider({ contained = false }: { contained?: boolean }) {
  return (
    <div className={`sacred-divider${contained ? " shell" : ""}`} role="separator" aria-label="Section divider">
      <span aria-hidden="true">◆</span><i /><strong aria-hidden="true">✦</strong><i /><span aria-hidden="true">◆</span>
    </div>
  );
}

export function ActionLink({ href, children, variant = "outline", arrow }: { href: string; children: ReactNode; variant?: "solid" | "outline" | "light"; arrow?: "right" | "down" | "out" }) {
  const glyph = arrow === "down" ? "↘" : arrow === "out" ? "↗" : "→";
  return <Link className={`button button-${variant}`} href={href}>{children}{arrow ? <span aria-hidden="true">{glyph}</span> : null}</Link>;
}

export function ArchiveList({ items, label = "Editorial archive", emptyMessage, showRead = false }: { items: Article[]; label?: string; emptyMessage?: string; showRead?: boolean }) {
  return (
    <section className="archive shell" aria-label={label}>
      {items.length ? items.map((item, index) => (
        <article className="archive-item" data-tone={item.columnSlug} key={item.slug}>
          <span className="archive-index">{String(index + 1).padStart(2, "0")}</span>
          <div className="archive-copy">
            <p><ColumnBadge slug={item.columnSlug} label={item.column} /> <StatusLabel status={item.status}>{item.statusLabel}</StatusLabel></p>
            <h2>{item.title}</h2><span>{item.excerpt}</span>
          </div>
          <div className="archive-meta">
            <span>By {item.author}</span>{showRead ? <span>{item.read}</span> : null}
            <Link href={item.href} aria-label={`Open ${item.title}`}>↗</Link>
          </div>
        </article>
      )) : <p className="empty-state">{emptyMessage ?? "The first dispatch is being prepared."}</p>}
    </section>
  );
}
