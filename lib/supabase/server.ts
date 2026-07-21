import "server-only";

import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { getSupabasePublicConfig } from "@/lib/config/environment";
import type { Database, EditorialRole } from "@/lib/types/database";

export async function createSupabaseServerClient(): Promise<SupabaseClient<Database> | null> {
  const config = getSupabasePublicConfig();
  if (!config) return null;

  const cookieStore = await cookies();
  return createServerClient<Database>(config.url, config.publishableKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (values) => {
        try {
          for (const { name, value, options } of values) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Server Components cannot always mutate cookies. Auth refresh is
          // completed in route handlers and client navigation where permitted.
        }
      },
    },
  });
}

export type DashboardAccess =
  | { state: "preview"; client: null; userId: null; role: "admin"; displayName: "Local preview" }
  | { state: "signed-out"; client: SupabaseClient<Database>; userId: null; role: null; displayName: null }
  | { state: "forbidden"; client: SupabaseClient<Database>; userId: string; role: EditorialRole; displayName: string }
  | { state: "ready"; client: SupabaseClient<Database>; userId: string; role: EditorialRole; displayName: string };

export async function getDashboardAccess(): Promise<DashboardAccess> {
  const client = await createSupabaseServerClient();
  if (!client) {
    return { state: "preview", client: null, userId: null, role: "admin", displayName: "Local preview" };
  }

  const { data: { user } } = await client.auth.getUser();
  if (!user) {
    return { state: "signed-out", client, userId: null, role: null, displayName: null };
  }

  const { data: profile } = await client
    .from("profiles")
    .select("display_name, role")
    .eq("id", user.id)
    .maybeSingle();

  const role = profile?.role ?? "viewer";
  const displayName = profile?.display_name ?? user.email ?? "Editorial user";
  if (!(["contributor", "editor", "admin"] as EditorialRole[]).includes(role)) {
    return { state: "forbidden", client, userId: user.id, role, displayName };
  }

  return { state: "ready", client, userId: user.id, role, displayName };
}
