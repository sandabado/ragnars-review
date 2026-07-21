import Link from "next/link";
import type { ReactNode } from "react";
import { BrandLockup } from "@/app/components/brand";
import type { EditorialRole } from "@/lib/types/database";

const studioNavigation = [
  ["Overview", "/dashboard", "Command"],
  ["Articles", "/dashboard/articles", "Editorial"],
  ["Voice Engine", "/dashboard/voice-engine", "AI desk"],
  ["Media", "/dashboard/media", "Library"],
  ["Subscribers", "/dashboard/subscribers", "Audience"],
  ["Analytics", "/dashboard/analytics", "Signal"],
  ["Settings", "/dashboard/settings", "System"],
] as const;

export function StudioShell({
  children,
  displayName,
  role,
  preview,
}: {
  children: ReactNode;
  displayName: string;
  role: EditorialRole;
  preview: boolean;
}) {
  return (
    <main className="studio-root" id="main">
      {preview && (
        <div className="studio-preview-banner" role="status">
          <span>Local preview</span>
          Supabase is not configured. The desk is fully inspectable; writes and AI generation remain disabled.
        </div>
      )}
      <div className="studio-frame">
        <aside className="studio-sidebar">
          <Link className="studio-brand" href="/dashboard" aria-label="Ragnar’s Review newsroom home">
            <BrandLockup compact />
          </Link>
          <div className="studio-sidebar-label">Editorial operating system</div>
          <nav aria-label="Newsroom">
            {studioNavigation.map(([label, href, field], index) => (
              <Link href={href} key={href}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{label}</strong>
                <em>{field}</em>
              </Link>
            ))}
          </nav>
          <div className="studio-identity">
            <span>{role}</span>
            <strong>{displayName}</strong>
            {preview ? (
              <Link href="/dashboard/settings">Connect services →</Link>
            ) : (
              <form action="/api/auth/signout" method="post"><button type="submit">Sign out →</button></form>
            )}
          </div>
        </aside>
        <div className="studio-workspace">{children}</div>
      </div>
    </main>
  );
}
