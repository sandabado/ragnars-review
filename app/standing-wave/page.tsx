import type { Metadata } from "next";
import { PageIntro } from "../components";

export const metadata: Metadata = { title: "The Standing Wave", description: "Technical and frequency analysis from The Engineers." };

const readings = [
  ["528 Hz", "The claim", "A frequency treated as medicine, symbol, marketing language, and measurable vibration—often in the same sentence."],
  ["A = 432", "The tuning", "A reference pitch with a long cultural afterlife. We separate its real acoustic consequences from invented history."],
  ["RT60", "The room", "Reverberation time does not describe beauty. It describes persistence. The rest is architecture, bodies, and judgment."],
] as const;

export default function StandingWavePage() {
  return (
    <main id="main">
      <PageIntro eyebrow="Technical panel / The Engineers" title="The Standing Wave" description="Where the metaphysical claim meets the instrument, the room, and the measurement. Wonder survives scrutiny—or it was never wonder." />
      <section className="wave-field shell" aria-label="Standing wave visualization">
        <div className="wave-lines" aria-hidden="true">
          {Array.from({ length: 9 }).map((_, index) => <span key={index} />)}
        </div>
        <div className="wave-caption">
          <span>Amplitude</span>
          <strong>Signal / Room / Body</strong>
          <span>Time</span>
        </div>
      </section>
      <section className="readings shell">
        <div className="section-heading">
          <div><p className="eyebrow">Current inquiries</p><h2>Claims under pressure</h2></div>
          <p>No debunking theater. No credulous fog. The work is to discover what can actually be said.</p>
        </div>
        <div className="reading-grid">
          {readings.map(([value, title, description]) => (
            <article key={value}>
              <span>{value}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <small>Full analysis forthcoming</small>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
