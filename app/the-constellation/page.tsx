import type { Metadata } from "next";
import { CrossPromo, PageIntro } from "../components";

export const metadata: Metadata = { title: "The Constellation", description: "How Ragnar’s Review relates to the Living Earth Constellation." };

export default function ConstellationPage() {
  return <main id="main"><PageIntro eyebrow="The wider field" title="The Constellation" description="The Living Earth Constellation is the wider network around the work. Ragnar’s Review is its editorial lens—not its sales desk." /><article className="policy shell"><p className="policy-lead">The relationship supplies context, not automatic approval.</p><p>Affiliations are disclosed and editorial judgment remains independent. The publication may examine work made inside the network, outside it, or in tension with it. Proximity makes disclosure more important, not criticism less necessary.</p></article><CrossPromo /></main>;
}
