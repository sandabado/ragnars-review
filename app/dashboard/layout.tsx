import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { StudioShell } from "@/app/components/studio/studio-shell";
import { getDashboardAccess } from "@/lib/supabase/server";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const access = await getDashboardAccess();
  if (access.state === "signed-out") redirect("/login?returnTo=/dashboard");

  if (access.state === "forbidden") {
    return (
      <main className="studio-access-state" id="main">
        <p className="eyebrow">Newsroom access</p>
        <h1>This account can read, but it cannot enter the desk.</h1>
        <p>Ask an administrator to assign contributor, editor, or admin access to {access.displayName}.</p>
      </main>
    );
  }

  return (
    <StudioShell displayName={access.displayName} role={access.role} preview={access.state === "preview"}>
      {children}
    </StudioShell>
  );
}
