import { getOpenAIConfig, isSupabaseConfigured, SUPABASE_PROJECT_REF, SUPABASE_PROJECT_URL } from "@/lib/config/environment";

export const metadata = { title: "Settings · Newsroom" };

export default function SettingsPage() {
  const supabaseReady = isSupabaseConfigured();
  const openaiReady = Boolean(getOpenAIConfig());
  return (
    <div className="studio-page">
      <header className="studio-page-header"><div><p className="eyebrow">Newsroom / System</p><h1>Platform settings</h1><p>The live configuration contract, with secrets kept outside the interface.</p></div></header>
      <div className="integration-grid">
        <article><div><span className="integration-state" data-ready={supabaseReady} /><p>Data, auth, storage</p></div><h2>Supabase</h2><dl><div><dt>Project ref</dt><dd>{SUPABASE_PROJECT_REF}</dd></div><div><dt>Project URL</dt><dd>{SUPABASE_PROJECT_URL}</dd></div><div><dt>Publishable key</dt><dd>{supabaseReady ? "Configured" : "Required"}</dd></div><div><dt>Migrations</dt><dd>Not applied by this build</dd></div></dl></article>
        <article><div><span className="integration-state" data-ready={openaiReady} /><p>Authenticated drafting</p></div><h2>OpenAI</h2><dl><div><dt>API key</dt><dd>{openaiReady ? "Configured server-side" : "Required"}</dd></div><div><dt>Model</dt><dd>{process.env.OPENAI_MODEL ?? "gpt-4o"}</dd></div><div><dt>Response storage</dt><dd>Disabled</dd></div><div><dt>Human approval</dt><dd>Required</dd></div></dl></article>
      </div>
      <section className="configuration-contract"><p className="eyebrow">Commissioning sequence</p><ol><li><span>01</span><div><strong>Add the publishable key</strong><p>Set <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> in <code>.env.local</code>.</p></div></li><li><span>02</span><div><strong>Review and push migrations</strong><p>Link only to <code>{SUPABASE_PROJECT_REF}</code>, dry-run, then apply.</p></div></li><li><span>03</span><div><strong>Create the first editor</strong><p>Invite the user in Supabase Auth, then promote its profile through a trusted SQL session.</p></div></li><li><span>04</span><div><strong>Activate the Voice Engine</strong><p>Add <code>OPENAI_API_KEY</code> server-side. Never expose it through a public variable.</p></div></li></ol></section>
    </div>
  );
}
