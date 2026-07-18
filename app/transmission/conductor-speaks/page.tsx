import type { Metadata } from "next";
import { PageIntro } from "../../components";

export const metadata: Metadata = { title: "The Conductor Speaks", description: "Launch dossier for Shannon Gawlik’s forthcoming conversation with Jesse Gawlik." };

export default function ConductorDossierPage() {
  const questions = ["When did you first hear what you call the hum?", "What broke in the old music-industry model?", "What is the Living Earth in one sentence?", "Why twelve houses—and why the dodecahedron?", "Why must the artist eat first?", "What does the Sandabado work mean to you?", "Why move from mixing to conducting?", "What is being built next?", "Who is this invitation for—and who is it not for?"];
  return <main id="main"><PageIntro eyebrow="The Transmission / Launch dossier" title="The Conductor Speaks" description="A forthcoming conversation between Shannon Gawlik and Jesse Gawlik about origin, burnout, architecture, and the invitation behind the Living Earth." /><section className="interview-dossier shell"><p className="eyebrow">Questions on the table</p><ol>{questions.map((question, index) => <li key={question}><span>{String(index + 1).padStart(2, "0")}</span><p>{question}</p></li>)}</ol><p className="dossier-note">This is an editorial preparation page, not a published interview. No answers have been attributed before the conversation occurs.</p></section></main>;
}
