import "server-only";

import { getDashboardAccess } from "@/lib/supabase/server";

export async function requireEditorialRequest() {
  const access = await getDashboardAccess();
  if (access.state === "preview") return { response: Response.json({ error: "Connect Supabase to save newsroom changes." }, { status: 503 }) } as const;
  if (access.state === "signed-out") return { response: Response.json({ error: "Sign in to continue." }, { status: 401 }) } as const;
  if (access.state === "forbidden") return { response: Response.json({ error: "Editorial access is required." }, { status: 403 }) } as const;
  return { access } as const;
}
