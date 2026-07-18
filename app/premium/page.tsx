import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../components";

export const metadata: Metadata = { title: "Premium Archive", robots: { index: false, follow: false } };
export default function PremiumPage() { return <main id="main"><PageIntro eyebrow="Frequency Insider" title="Premium archive" description="Extended interviews, technical dossiers, early reviews, demos, and field audio will gather here after member access is active." /><section className="member-preview shell"><p>The archive is intentionally closed until Ghost authentication and access controls are provisioned and tested.</p><Link className="button button-solid" href="/subscribe">View the tiers <span aria-hidden="true">→</span></Link></section></main>; }
