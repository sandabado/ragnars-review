import { VoiceEngineClient } from "@/app/components/editor/voice-engine-client";
import { isSupabaseConfigured } from "@/lib/config/environment";

export const metadata = { title: "Voice Engine · Newsroom" };

export default function VoiceEnginePage() {
  return (
    <div className="studio-page">
      <header className="studio-page-header">
        <div><p className="eyebrow">Newsroom / AI desk</p><h1>The Ragnar Voice Engine</h1><p>Context-aware drafting with a visible human approval boundary.</p></div>
        <div className="voice-engine-standard"><span>HITL</span><strong>Human in the loop</strong><em>Required</em></div>
      </header>
      <VoiceEngineClient preview={!isSupabaseConfigured()} />
    </div>
  );
}
