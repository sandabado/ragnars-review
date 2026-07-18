export type ColumnSlug = "ragnars-review" | "standing-wave" | "transmission" | "blueprint" | "from-the-node";
export type Verdict = "It Transforms" | "It Sustains" | "It Resonates" | "It Fades" | "It Dissolves";

export type Article = {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  column: string;
  columnSlug: ColumnSlug;
  author: string;
  date: string;
  dateISO: string;
  read: string;
  accent: string;
  visual: string;
  status: "published" | "launch-dossier" | "in-development";
  statusLabel: string;
  tags: string[];
  verdict?: Verdict;
};

export const columns = [
  {
    slug: "ragnars-review",
    title: "Ragnar’s Review",
    byline: "By Ragnar",
    description: "Signature assessments of music, film, books, and culture. The question is always the same: does it sustain?",
    frequency: "Biweekly",
    href: "/reviews",
    accent: "#6d4aff",
  },
  {
    slug: "standing-wave",
    title: "The Standing Wave",
    byline: "The Engineers",
    description: "Acoustics, psychoacoustics, tuning systems, and the technical claims hidden inside cultural language.",
    frequency: "Monthly",
    href: "/standing-wave",
    accent: "#00b4d8",
  },
  {
    slug: "transmission",
    title: "The Transmission",
    byline: "Shannon Gawlik",
    description: "Story, memory, and archetypal cultural analysis from the long trail between signal and meaning.",
    frequency: "Monthly",
    href: "/transmission",
    accent: "#ff8c42",
  },
  {
    slug: "blueprint",
    title: "The Blueprint",
    byline: "Hakon Gawlik",
    description: "Future vision: what is emerging, who is building it, and what the next form asks of us.",
    frequency: "Monthly",
    href: "/blueprint",
    accent: "#ffd60a",
  },
  {
    slug: "from-the-node",
    title: "From the Node",
    byline: "The Framers",
    description: "Ground reports from construction, rehearsal, gathering, and the actual work of making culture physical.",
    frequency: "Biweekly",
    href: "/from-the-node",
    accent: "#52b788",
  },
] as const;

export const articles: Article[] = [
  {
    slug: "sandabado-sessions",
    href: "/reviews/sandabado-sessions",
    title: "Does It Sustain? — Inside the Sandabado Sessions",
    excerpt: "A desert record built less like a collection of songs than a piece of weather—arriving slowly, altering the room, refusing to leave.",
    column: "Ragnar’s Review",
    columnSlug: "ragnars-review",
    author: "Ragnar",
    date: "Launch issue",
    dateISO: "2026-07-18",
    read: "Long-form review",
    accent: "#6d4aff",
    visual: "sandabado",
    status: "launch-dossier",
    statusLabel: "Launch dossier",
    tags: ["sandabado", "528hz", "whole-body-studios", "new-earth-frequency", "feed-first"],
  },
  {
    slug: "528-hz-evidence-myth",
    href: "/standing-wave",
    title: "528 Hz: Evidence, Myth, and the Space Between",
    excerpt: "A frequency treated as medicine, symbol, marketing language, and measurable vibration—often in the same sentence.",
    column: "The Standing Wave",
    columnSlug: "standing-wave",
    author: "The Engineers",
    date: "In development",
    dateISO: "2026-07-25",
    read: "Technical dossier",
    accent: "#00b4d8",
    visual: "wave",
    status: "in-development",
    statusLabel: "In development",
    tags: ["528hz", "acoustics", "new-earth-frequency"],
  },
  {
    slug: "conductor-speaks",
    href: "/transmission/conductor-speaks",
    title: "The Conductor Speaks — Jesse Gawlik on the Living Earth",
    excerpt: "A conversation about hearing the hum, leaving the old industry, and building an economy in which the artist eats first.",
    column: "The Transmission",
    columnSlug: "transmission",
    author: "Shannon Gawlik",
    date: "Launch dossier",
    dateISO: "2026-08-01",
    read: "Long-form interview",
    accent: "#ff8c42",
    visual: "transmission",
    status: "launch-dossier",
    statusLabel: "Launch dossier",
    tags: ["constellation", "feed-first"],
  },
  {
    slug: "music-after-platforms",
    href: "/blueprint",
    title: "Music After the Platform Era",
    excerpt: "If the platform is no longer the destination, what replaces it? A field guide to the structures beginning to emerge.",
    column: "The Blueprint",
    columnSlug: "blueprint",
    author: "Hakon Gawlik",
    date: "In development",
    dateISO: "2026-08-08",
    read: "Future essay",
    accent: "#ffd60a",
    visual: "blueprint",
    status: "in-development",
    statusLabel: "In development",
    tags: ["constellation", "sovereignty"],
  },
  {
    slug: "frame-learns-ground",
    href: "/from-the-node",
    title: "What the Frame Learns From the Ground",
    excerpt: "A field report on materials, weather, sequence, and the intelligence that only appears once the plan meets the site.",
    column: "From the Node",
    columnSlug: "from-the-node",
    author: "The Framers",
    date: "In development",
    dateISO: "2026-08-15",
    read: "Field report",
    accent: "#52b788",
    visual: "node",
    status: "in-development",
    statusLabel: "In development",
    tags: ["constellation", "feed-first"],
  },
  {
    slug: "cost-of-perfect-sound",
    href: "/reviews",
    title: "The Cost of Perfect Sound",
    excerpt: "Technical polish can reveal a performance. It can also remove every trace that a human body was there.",
    column: "Ragnar’s Review",
    columnSlug: "ragnars-review",
    author: "Ragnar",
    date: "In development",
    dateISO: "2026-08-22",
    read: "Critical essay",
    accent: "#6d4aff",
    visual: "signal",
    status: "in-development",
    statusLabel: "In development",
    tags: ["acoustics", "whole-body-studios"],
  },
  {
    slug: "memory-listening-room",
    href: "/transmission",
    title: "Memory Is the First Listening Room",
    excerpt: "Before a song reaches the ear, it enters every room in which the listener has already lived.",
    column: "The Transmission",
    columnSlug: "transmission",
    author: "Shannon Gawlik",
    date: "In development",
    dateISO: "2026-08-29",
    read: "Transmission essay",
    accent: "#ff8c42",
    visual: "memory",
    status: "in-development",
    statusLabel: "In development",
    tags: ["transmission", "constellation"],
  },
];

export const dispatches = articles.map(({ column, title, date, read, href, status, statusLabel }) => ({ column, title, date, read, href, status, statusLabel }));

export const verdicts: { verdict: Verdict; meaning: string; color: string }[] = [
  { verdict: "It Transforms", meaning: "Rare. Paradigm-shifting. The work changes the field around it.", color: "#6d4aff" },
  { verdict: "It Sustains", meaning: "Enduring, aligned, and built to remain useful after novelty passes.", color: "#52b788" },
  { verdict: "It Resonates", meaning: "A strong signal with partial alignment. Worth hearing closely.", color: "#ffd60a" },
  { verdict: "It Fades", meaning: "Well-crafted but hollow. The surface lasts longer than the meaning.", color: "#ff8c42" },
  { verdict: "It Dissolves", meaning: "Extractive, derivative, or unable to survive honest attention.", color: "#ef476f" },
];

export const memberships = [
  { name: "Reader", price: "Free", annual: "Always", description: "The public record", benefits: ["All public reviews", "Weekly Standing Wave Dispatch", "Article discussion when Ghost membership opens"] },
  { name: "Frequency Insider", price: "$10 / month", annual: "$96 / year", description: "The deeper record", benefits: ["Everything in Reader", "Unreleased demos and studio outtakes", "Extended interviews", "48-hour early access", "10% Whole Body store benefit"] },
  { name: "Constellation Patron", price: "$50 / month", annual: "$480 / year", description: "The sustaining circle", benefits: ["Everything in Frequency Insider", "Monthly written Q&A with Ragnar", "Retreat priority", "Annual physical review zine", "Review consideration line"] },
] as const;
