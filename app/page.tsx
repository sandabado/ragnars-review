import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CrossPromo, StoryCard } from "./components";
import { articles, columns, dispatches } from "./data";

export const metadata: Metadata = {
  title: { absolute: "Ragnar’s Review — Independent cultural criticism" },
  description:
    "Sharp, independent criticism of music, film, art, frequency, and the culture being built next.",
};

export default function Home() {
  return (
    <main id="main">
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-kicker">
          <span>Independent criticism</span>
          <span>Issue 001 / July 2026</span>
        </div>
        <div className="poster-stage">
          <div className="poster-copy">
            <h1 id="hero-title">
              <span>Ragnar’s</span>
              <span>Review</span>
            </h1>
            <div className="poster-rule" aria-hidden="true"><span /></div>
            <p className="poster-tagline">Whatever the Greater Good Demands</p>
          </div>
          <div className="hero-mark" aria-hidden="true">
            <div className="signal-disc">
              <div className="signal-ring signal-ring-one" />
              <div className="signal-ring signal-ring-two" />
              <div className="signal-axis signal-axis-x" />
              <div className="signal-axis signal-axis-y" />
              <span>R</span>
            </div>
          </div>
        </div>
        <div className="hero-question">
          <div>
            <p className="eyebrow">The essential question</p>
            <h2>Does it sustain?</h2>
          </div>
          <p className="hero-deck">
              A review is not applause. It is a test of what remains after the
              noise, the market, and the moment have passed.
          </p>
          <div className="button-row">
            <Link className="button button-solid" href="#lead-review">
              Read the lead review <span aria-hidden="true">↘</span>
            </Link>
            <Link className="button button-ghost" href="/about">
              Read the manifesto
            </Link>
          </div>
        </div>
        <div className="hero-ruling">
          <span>Music</span>
          <span>Film</span>
          <span>Art</span>
          <span>Frequency</span>
          <span>Culture</span>
        </div>
      </section>

      <section className="lead shell" id="lead-review" aria-labelledby="lead-title">
        <div className="section-label">
          <span>01</span>
          <p>Ragnar’s Review</p>
        </div>
        <article className="featured-story">
          <div className="featured-story-image" aria-hidden="true" />
          <div className="featured-story-shade" aria-hidden="true" />
          <div className="featured-story-copy">
            <div className="article-meta">
              <span>Ragnar’s Review / Music</span>
              <span>Launch dossier</span>
              <span>By Ragnar · Long-form review</span>
            </div>
            <p className="featured-kicker">The launch review</p>
            <h2 id="lead-title">Does It Sustain?<span>Inside the Sandabado Sessions</span></h2>
            <p className="standfirst">Sandabado is not background music. It is an attempt to alter the room. The question is whether the signal reaches beyond its own intention.</p>
            <div className="featured-actions">
              <Link className="button button-solid" href="/reviews/sandabado-sessions">Read the review <span aria-hidden="true">→</span></Link>
              <span><small>Editorial status</small>Verdict under review</span>
            </div>
          </div>
        </article>
      </section>

      <section className="latest shell" aria-labelledby="latest-title">
        <div className="section-heading section-heading-compact">
          <div><p className="eyebrow">The editorial desk</p><h2 id="latest-title">Next in the issue</h2></div>
          <p>Reporting, criticism, technical inquiry, and field writing currently moving through the publication.</p>
        </div>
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
        <div className="section-heading">
          <div>
            <p className="eyebrow">Five fields of inquiry</p>
            <h2 id="columns-title">The columns</h2>
          </div>
          <p>
            One publication. Five distinct lenses. Each voice is named; every
            judgment remains accountable.
          </p>
        </div>
        <div className="column-grid">
          {columns.map((column, index) => (
            <article className="column-card" key={column.title} style={{ "--accent": column.accent } as CSSProperties}>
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
        <div className="section-heading section-heading-compact">
          <div>
            <p className="eyebrow">Latest dispatches</p>
            <h2 id="dispatch-title">From the desk</h2>
          </div>
          <Link className="text-link" href="/reviews">
            View all writing <span aria-hidden="true">→</span>
          </Link>
        </div>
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

      <CrossPromo />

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
            <Link className="button button-light" href="/subscribe">
              Join the dispatch <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
