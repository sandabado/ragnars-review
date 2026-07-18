import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ColumnBadge, CrossPromo } from "../../components";

export const metadata: Metadata = {
  title: "Does It Sustain? — Inside the Sandabado Sessions",
  description: "A Ragnar’s Review launch dossier examining the Sandabado sessions, their 528Hz claim, their craft, and whether the work sustains.",
  alternates: { canonical: "/reviews/sandabado-sessions" },
  openGraph: { type: "article", title: "Does It Sustain? — Inside the Sandabado Sessions", description: "The launch review dossier from Ragnar’s Review.", images: ["/og.png"] },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Does It Sustain? — Inside the Sandabado Sessions",
  author: { "@type": "Person", name: "Ragnar" },
  publisher: { "@type": "Organization", name: "Ragnar’s Review", url: "https://ragnars.review" },
  image: "https://ragnars.review/sandabado-sessions.jpg",
  description: "A launch dossier examining the Sandabado sessions and the Greater Good question at their center.",
  isAccessibleForFree: true,
};

const score = ["Frequency alignment", "Craftsmanship", "Emotional resonance", "Originality", "Sustainability"];

export default function SandabadoReviewPage() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article className="review-article">
        <header className="article-header shell">
          <ColumnBadge slug="ragnars-review" label="Ragnar’s Review / Music" />
          <h1>Does It Sustain?<span>Inside the Sandabado Sessions</span></h1>
          <p className="article-deck">Sandabado is not background music. It is an attempt to alter the room. This launch dossier establishes the questions the finished review must answer.</p>
          <div className="article-credit"><span>By Ragnar</span><span>Launch dossier</span><span>Long-form review</span></div>
        </header>
        <figure className="article-hero shell">
          <Image
            src="/sandabado-sessions.jpg"
            alt="Sandabado standing in the Joshua Tree landscape"
            width={2000}
            height={1333}
            sizes="(max-width: 767px) 100vw, 92vw"
          />
          <figcaption>Yucca Valley, California. Photograph supplied by the artist.</figcaption>
        </figure>
        <div className="article-layout shell">
          <aside className="article-aside">
            <p>Relationship disclosure</p>
            <span>Sandabado is part of the wider Whole Body Studios context. That affiliation will be disclosed in the published review and does not determine the verdict.</span>
            <p>Editorial status</p><strong>In assessment</strong>
          </aside>
          <div className="article-prose">
            <p className="article-opening">Sandabado is not an album. It is a frequency proposition. The question is not whether that language is compelling. The question is whether the work can carry the weight of its own claim.</p>
            <h2>The context</h2>
            <p>The sessions arrive from Whole Body Studios, described not simply as a label but as a frequency factory: a place where recording, environment, intention, and the economics around the artist are treated as one system.</p>
            <p>That system includes Feed First—the declared principle that the artist should eat before the platform. It is a serious proposition. A serious proposition deserves more than promotional agreement; it deserves a review capable of examining the art and the structure around it separately.</p>
            <h2>The assessment ahead</h2>
            <p>The finished review will listen through five lenses: what the tuning measurably changes; whether the engineering serves the performance; where emotional resonance appears without explanation; where the record risks confusing intention with effect; and what remains after its founding language is removed.</p>
            <p>A track-by-track judgment cannot be responsibly completed until the final sequence, masters, credits, and listening references are fixed. This page therefore remains a launch dossier, not a published verdict.</p>
            <section className="scorecard" aria-labelledby="scorecard-title">
              <div><p className="eyebrow">The score</p><h2 id="scorecard-title">Held open</h2></div>
              <ol>{score.map((category) => <li key={category}><span>{category}</span><strong>Pending</strong></li>)}</ol>
            </section>
            <div className="verdict-box verdict-pending"><p>Editorial verdict</p><strong>Under review</strong><span>The official language—Transforms, Sustains, Resonates, Fades, or Dissolves—will appear only when the assessment is complete.</span></div>
            <h2>The greater good</h2>
            <p>A work does not serve the greater good because it says that it does. It serves through what it enables: attention, memory, repair, courage, relation, or a more honest encounter with the self. The finished review will ask who this record is for, what it requires of them, and whether its signal survives beyond the community that already shares its language.</p>
            <p className="article-closing">The intention is clear. The judgment remains open. That is where criticism begins.</p>
            <Link className="button button-ghost" href="/about">Read the Greater Good standard <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </article>
      <CrossPromo />
    </main>
  );
}
