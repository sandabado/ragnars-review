import type { Metadata } from "next";
import Link from "next/link";
import { ActionLink, CrossPromo, PublisherSignature, SacredDivider, SectionHeading, StoryCard } from "./components";
import { articles, columns, dispatches } from "./data";

export const metadata: Metadata = {
  title: { absolute: "Ragnar’s Review — Independent cultural criticism" },
  description:
    "Sharp, independent criticism of music, film, art, frequency, and the culture being built next.",
};

export default function Home() {
  return (
    <main id="main">
      <section className="launch-hero" id="lead-review" aria-labelledby="hero-title">
        <div className="launch-hero-image" aria-hidden="true" />
        <div className="launch-hero-shade" aria-hidden="true" />
        <div className="shell launch-hero-inner">
          <div className="launch-hero-index">
            <span>01</span>
            <strong>Ragnar’s Review</strong>
            <em>Issue 001 · July 2026</em>
          </div>
          <article className="launch-hero-story">
            <div className="article-meta">
              <span>Ragnar’s Review / Music</span>
              <span>Launch dossier</span>
              <span>By Ragnar · Long-form review</span>
            </div>
            <p className="launch-hero-kicker">The launch review</p>
            <h1 id="hero-title">Does It Sustain?<span>Inside the Sandabado Sessions</span></h1>
            <p className="standfirst">Sandabado is not background music. It is an attempt to alter the room. The question is whether the signal reaches beyond its own intention.</p>
            <div className="launch-hero-actions">
              <ActionLink href="/reviews/sandabado-sessions" variant="solid" arrow="right">Read the review</ActionLink>
              <span><small>Editorial status</small>Verdict under review</span>
            </div>
          </article>
          <div className="launch-hero-ruling" aria-label="Editorial coverage">
            <span>Music</span><span>Film</span><span>Art</span><span>Frequency</span><span>Culture</span>
          </div>
        </div>
      </section>

      <SacredDivider contained />

      <section className="latest shell" aria-labelledby="latest-title">
        <SectionHeading id="latest-title" eyebrow="The editorial desk" title="Next in the issue" description="Reporting, criticism, technical inquiry, and field writing currently moving through the publication." compact />
        <div className="story-grid">
          {articles.slice(1, 3).map((article) => <StoryCard article={article} size="secondary" key={article.slug} />)}
          {articles.slice(3, 7).map((article) => <StoryCard article={article} key={article.slug} />)}
        </div>
      </section>

      <section className="measure">
        <div className="shell measure-grid">
          <div className="measure-intro">
            <p className="eyebrow">The measure</p>
            <h2>Attention without allegiance.</h2>
            <p>
              Every work is tested against three conditions. Not taste. Not
              access. Not proximity to power.
            </p>
          </div>
          <ol className="measure-list">
            <li>
              <span>01</span>
              <div>
                <h3>Craft</h3>
                <p>Is the work made with intention, command, and honest risk?</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>Consequence</h3>
                <p>Does it change the room—or merely occupy it?</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Continuance</h3>
                <p>What survives when novelty and promotion fall away?</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="columns shell" aria-labelledby="columns-title">
        <SectionHeading id="columns-title" eyebrow="Five fields of inquiry" title="The columns" description="One publication. Five distinct lenses. Each voice is named; every judgment remains accountable." />
        <div className="column-grid">
          {columns.map((column, index) => (
            <article className="column-card" data-tone={column.slug} key={column.title}>
              <div className="column-index">0{index + 1}</div>
              <p className="column-byline">{column.byline}</p>
              <h3>{column.title}</h3>
              <p>{column.description}</p>
              <div className="column-frequency">{column.frequency}</div>
              <Link href={column.href} aria-label={`Explore ${column.title}`}>
                Explore <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="dispatch shell" aria-labelledby="dispatch-title">
        <SectionHeading id="dispatch-title" eyebrow="Latest dispatches" title="From the desk" compact action={<Link className="text-link" href="/reviews">View all writing <span aria-hidden="true">→</span></Link>} />
        <div className="dispatch-list">
          {dispatches.slice(0, 4).map((dispatch, index) => (
            <Link className="dispatch-row" href={dispatch.href} key={dispatch.title}>
              <span className="dispatch-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p>{dispatch.column}</p>
                <h3>{dispatch.title}</h3>
              </div>
              <span className="dispatch-date">{dispatch.statusLabel}</span>
              <span className="dispatch-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="publisher-seal shell" aria-label="Ragnar’s Review publisher signature">
        <PublisherSignature />
      </section>

      <CrossPromo />

      <SacredDivider contained />

      <section className="subscribe-band">
        <div className="shell subscribe-grid">
          <div>
            <p className="eyebrow">The Standing Wave Dispatch</p>
            <h2>Read before the verdict travels.</h2>
          </div>
          <div>
            <p>
              Ragnar’s sharpest reviews, exclusive transmissions, and the week’s
              signal—delivered every Friday without an algorithm between us.
            </p>
            <ActionLink href="/subscribe" variant="light" arrow="right">Join the dispatch</ActionLink>
          </div>
        </div>
      </section>
    </main>
  );
}
