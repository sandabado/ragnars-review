import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { PageIntro } from "../components";
import { verdicts } from "../data";

export const metadata: Metadata = { title: "Who Is Ragnar?", description: "The editorial manifesto and Greater Good standard of Ragnar’s Review." };

export default function AboutPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="Editorial manifesto" title="Who is Ragnar?" description="Ragnar is not a disguise. Ragnar is the critical distance required to look directly at the work—including the work made by those closest to us." />
      <article className="manifesto shell">
        <aside>
          <p>Voice</p><strong>Ragnar</strong>
          <p>Publisher</p><strong>Whole Body Press</strong>
          <p>Standard</p><strong>The Greater Good</strong>
          <p>First principle</p><strong>Disclose the relationship</strong>
        </aside>
        <div className="manifesto-body">
          <p className="manifesto-lead">The Old World gave you critics who rate art like stockbrokers rate bonds: a number reducing a human expression to a transaction grade.</p>
          <h2>The problem with modern criticism</h2>
          <p>Too much music media serves the platform before it serves the listener. Access becomes leverage. Promotion becomes criticism. A review is optimized to travel rather than written to clarify what the work actually carries.</p>
          <p>Ragnar’s Review rejects the courtesy blur. That does not mean cruelty, contrarian performance, or the borrowed authority of technical language. It means attention without allegiance: enough patience to understand the intention, and enough distance to say whether the intention survived the making.</p>
          <blockquote>“I am not your name. I am your mirror.”</blockquote>
          <h2>The mask creates honesty</h2>
          <p>Jesse Gawlik is the hand. Ragnar is the editorial voice used for critical assessment. The distinction is public, deliberate, and structural. It protects relationship from judgment and judgment from relationship.</p>
          <p>If an artist is a friend, collaborator, or Framer, proximity does not purchase praise. Affiliations are disclosed. The review must remain useful to the reader, to the culture, and ultimately to the artist.</p>
          <h2>The Greater Good test</h2>
          <p>Every work changes the conditions around it, however slightly. The question is not whether it is popular, expensive, technically immaculate, or aligned with the critic’s taste. The question is what it asks of the listener—and what it makes possible afterward.</p>
          <div className="verdict-system" aria-label="Ragnar’s Review verdict system">
            {verdicts.map((item, index) => <div key={item.verdict} style={{ "--verdict-color": item.color } as CSSProperties}><span>0{index + 1}</span><strong>{item.verdict}</strong><p>{item.meaning}</p></div>)}
          </div>
          <h2>Criticism is stewardship</h2>
          <p>We do not publish cruelty disguised as intelligence. We do not trade access for enthusiasm. We separate measurable claims from symbolism without treating either as disposable. Material errors are corrected. A named human editor remains accountable for every published judgment.</p>
          <div className="manifesto-principles">
            <div><span>01</span><p>Declare the relationship.</p></div>
            <div><span>02</span><p>Examine the claim.</p></div>
            <div><span>03</span><p>Respect the reader.</p></div>
            <div><span>04</span><p>Serve what sustains.</p></div>
          </div>
          <h2>The dispatch</h2>
          <p>The Standing Wave Dispatch gathers the week’s reviews, transmissions, blueprints, and reports from the Node. Subscribe. Read. Decide for yourself—but decide with intention.</p>
          <p className="manifesto-closing">The music is the message. The review is the reflection. The greater good is the standard.</p>
          <Link className="button button-solid" href="/subscribe">Join the dispatch <span aria-hidden="true">→</span></Link>
          <p className="legal-disclaimer">Ragnar’s Review is an editorial publication of Whole Body Press. Reviews reflect the editorial judgment of the author and do not constitute investment, legal, or financial advice. The verdict system—Transforms, Sustains, Resonates, Fades, and Dissolves—is an editorial opinion, not an objective measurement. Artists reviewed may or may not be affiliated with the Living Earth Constellation.</p>
        </div>
      </article>
    </main>
  );
}
