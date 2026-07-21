import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSiteUrl } from "@/lib/config/environment";

export async function POST() {
  const client = await createSupabaseServerClient();
  if (client) await client.auth.signOut();
  return Response.redirect(new URL("/login", getSiteUrl()), 303);
}
