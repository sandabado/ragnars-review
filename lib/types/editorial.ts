import type { ArticleColumn, ArticleStatus, ArticleVerdict } from "./database";

export type EditorialArticle = {
  id: string;
  title: string;
  slug: string;
  deck: string;
  bodyHtml: string;
  column: ArticleColumn;
  articleType: string;
  status: ArticleStatus;
  featuredImageUrl: string;
  featuredImageAlt: string;
  verdict: ArticleVerdict | null;
  updatedAt: string;
  readingTimeMinutes: number;
  authorName: string;
};

export type ArticleDraftInput = {
  title: string;
  slug: string;
  deck: string;
  bodyHtml: string;
  column: ArticleColumn;
  articleType: string;
  status: ArticleStatus;
  featuredImageUrl: string;
  featuredImageAlt: string;
  seoTitle: string;
  seoDescription: string;
};

export const articleStatuses: { value: ArticleStatus; label: string }[] = [
  { value: "draft", label: "Draft" },
  { value: "in_review", label: "In review" },
  { value: "scheduled", label: "Scheduled" },
  { value: "published", label: "Published" },
  { value: "archived", label: "Archived" },
];

export const articleColumns: { value: ArticleColumn; label: string }[] = [
  { value: "ragnars_review", label: "Ragnar’s Review" },
  { value: "standing_wave", label: "The Standing Wave" },
  { value: "transmission", label: "The Transmission" },
  { value: "blueprint", label: "The Blueprint" },
  { value: "from_the_node", label: "From the Node" },
];
