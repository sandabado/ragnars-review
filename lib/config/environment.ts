export const SUPABASE_PROJECT_REF = "tbzhcncsfjagqaghucfp";
export const SUPABASE_PROJECT_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ??
  `https://${SUPABASE_PROJECT_REF}.supabase.co`;

export function getSupabasePublicConfig() {
  const publishableKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!publishableKey) return null;
  return { url: SUPABASE_PROJECT_URL, publishableKey };
}

export function isSupabaseConfigured() {
  return getSupabasePublicConfig() !== null;
}

export function getOpenAIConfig() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  return {
    apiKey,
    model: process.env.OPENAI_MODEL ?? "gpt-4o",
  };
}

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001";
}
