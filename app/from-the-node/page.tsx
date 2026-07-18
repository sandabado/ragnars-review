import type { Metadata } from "next";
import { ColumnLanding } from "../components";

export const metadata: Metadata = { title: "From the Node", description: "Ground reports from the Framers." };

export default function FromTheNodePage() {
  return <ColumnLanding slug="from-the-node" eyebrow="Field reports / The Framers" title="From the Node" description="Ground reports from rehearsal, gathering, construction, and the work of making culture physical. Plans meet weather here." />;
}
