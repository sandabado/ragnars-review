import type { Metadata } from "next";
import { memberships } from "../data";
import { PageIntro } from "../components";
import { SubscribeForm } from "./SubscribeForm";

export const metadata: Metadata = { title: "Subscribe", description: "Join the weekly Standing Wave Dispatch or support Ragnar’s Review." };

export default function SubscribePage() {
  return (
    <main id="main">
      <PageIntro eyebrow="The Standing Wave Dispatch" title="Read without an intermediary" description="Reviews, technical dossiers, transmissions, blueprints, and field notes—delivered every Friday without a platform deciding whether you should see them." />
      <section className="subscription shell" id="newsletter" aria-label="Membership tiers">
        {memberships.map((tier, index) => (
          <article className={`subscription-card ${index === 0 ? "subscription-card-featured" : ""}`} key={tier.name}>
            <p>{tier.name}</p><h2>{tier.price}</h2><span>{tier.annual}</span>
            <strong>{tier.description}</strong>
            <ul>{tier.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
            {index === 0 ? <SubscribeForm /> : <button className="button button-ghost" type="button" disabled>Membership opens soon</button>}
          </article>
        ))}
      </section>
      <p className="shell membership-note">Paid membership, payment processing, account management, and gated access remain inactive until Ghost and Stripe are provisioned and tested.</p>
    </main>
  );
}
