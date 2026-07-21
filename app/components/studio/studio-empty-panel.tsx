import Link from "next/link";

export function StudioEmptyPanel({ number, eyebrow, title, description, action }: { number: string; eyebrow: string; title: string; description: string; action?: { label: string; href: string } }) {
  return (
    <section className="studio-empty-panel">
      <span>{number}</span><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2><p>{description}</p>{action && <Link href={action.href}>{action.label} →</Link>}</div>
    </section>
  );
}
