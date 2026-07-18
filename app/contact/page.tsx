import type { Metadata } from "next";
import { PageIntro } from "../components";

export const metadata: Metadata = { title: "Contact", description: "Editorial and publication contact information." };

export default function ContactPage() {
  return <main id="main"><PageIntro eyebrow="Open a channel" title="Contact" description="Editorial pitches, corrections, rights questions, and review consideration each deserve a clear destination." /><section className="contact-grid shell"><div><span>Editorial</span><h2>Corrections & pitches</h2><p>The verified publication email will appear here before launch.</p></div><div><span>Artists</span><h2>Review consideration</h2><p>Submission requirements will be published when the editorial calendar opens.</p></div><div><span>Privacy</span><h2>Data requests</h2><p>A verified privacy contact will be activated before any production member data is collected.</p></div></section></main>;
}
