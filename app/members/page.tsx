import type { Metadata } from "next";
import { ActionLink, PageIntro } from "../components";

export const metadata: Metadata = { title: "Members", robots: { index: false, follow: false } };
export default function MembersPage() { return <main id="main"><PageIntro eyebrow="Member field" title="The deeper record" description="Member profiles, early reviews, studio material, and the Framer Forum will live here once Ghost membership is connected." /><section className="member-preview shell"><p>This local build does not create accounts or grant gated access.</p><ActionLink href="/subscribe" variant="solid" arrow="right">See membership tiers</ActionLink></section></main>; }
