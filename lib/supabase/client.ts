"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabasePublicConfig } from "@/lib/config/environment";
import type { Database } from "@/lib/types/database";

let browserClient: SupabaseClient<Database> | null | undefined;

export function createSupabaseBrowserClient() {
  if (browserClient !== undefined) return browserClient;

  const config = getSupabasePublicConfig();
  browserClient = config
    ? createBrowserClient<Database>(config.url, config.publishableKey)
    : null;

  return browserClient;
}
