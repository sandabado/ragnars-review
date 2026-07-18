import type { Metadata } from "next";
import { ColumnLanding } from "../components";

export const metadata: Metadata = { title: "The Transmission", description: "Story, memory, and archetypal cultural analysis by Shannon Gawlik." };

export default function TransmissionPage() {
  return <ColumnLanding slug="transmission" eyebrow="Shannon Gawlik / The Wolf" title="The Transmission" description="Story, memory, and the human experience between signal and meaning. The place where culture becomes personal before it becomes history." />;
}
