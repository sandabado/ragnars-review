import type { Metadata } from "next";
import { ActionLink, PageIntro } from "../components";

export const metadata: Metadata = { title: "Account", robots: { index: false, follow: false } };
export default function AccountPage() { return <main id="main"><PageIntro eyebrow="Membership" title="Account" description="Subscription management will be handled by the verified Ghost and Stripe member portal." /><section className="member-preview shell"><p>No account exists in this local preview. Nothing entered here is stored or billed.</p><ActionLink href="/subscribe" arrow="right">Return to membership</ActionLink></section></main>; }
