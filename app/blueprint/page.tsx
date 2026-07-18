import type { Metadata } from "next";
import { ColumnLanding } from "../components";

export const metadata: Metadata = { title: "The Blueprint", description: "Future-facing essays by Hakon Gawlik." };

export default function BlueprintPage() {
  return <ColumnLanding slug="blueprint" eyebrow="Hakon Gawlik / The Hawk" title="The Blueprint" description="Future-facing essays on what is emerging, who is building it, and what the next form requires from artists, institutions, and audiences." />;
}
