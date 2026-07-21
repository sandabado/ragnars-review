import { createSupabaseServerClient } from "@/lib/supabase/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const client = await createSupabaseServerClient();
  if (!client) return Response.json({ error: "Dispatch enrollment is not configured yet." }, { status: 503 });

  let body: unknown;
  try { body = await request.json(); } catch { return Response.json({ error: "A valid JSON body is required." }, { status: 400 }); }
  if (!body || typeof body !== "object") return Response.json({ error: "An email address is required." }, { status: 400 });
  const input = body as Record<string, unknown>;

  // Honeypot: accept the request without persisting bot-submitted data.
  if (typeof input.website === "string" && input.website.trim()) return Response.json({ accepted: true }, { status: 202 });
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase().slice(0, 320) : "";
  if (!emailPattern.test(email)) return Response.json({ error: "Enter a valid email address." }, { status: 400 });

  const { error } = await client.from("subscribers").insert({
    email,
    tier: "reader",
    status: "pending",
    source: "website",
    metadata: {},
  });

  // A duplicate returns the same response so the endpoint does not disclose
  // whether an address already belongs to the readership.
  if (error && error.code !== "23505") return Response.json({ error: "Enrollment could not be completed. Try again shortly." }, { status: 500 });
  return Response.json({ accepted: true }, { status: 202 });
}
