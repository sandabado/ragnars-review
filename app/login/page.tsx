import { BrandLockup } from "@/app/components/brand";
import { isSupabaseConfigured, SUPABASE_PROJECT_REF } from "@/lib/config/environment";
import { LoginForm } from "./login-form";

export const metadata = { title: "Newsroom sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ returnTo?: string }> }) {
  const query = await searchParams;
  const returnTo = query.returnTo?.startsWith("/dashboard") ? query.returnTo : "/dashboard";
  return (
    <main className="login-page" id="main">
      <section className="login-brand-field"><BrandLockup /><p>Editorial access is named, authenticated, and accountable.</p><span>Project {SUPABASE_PROJECT_REF}</span></section>
      <section className="login-panel"><div><p className="eyebrow">Private desk</p><h1>Enter the newsroom.</h1><p>Public readers never pass through this door. Editorial actions do.</p></div><LoginForm returnTo={returnTo} configured={isSupabaseConfigured()} /></section>
    </main>
  );
}
