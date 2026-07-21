export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type EditorialRole = "viewer" | "contributor" | "editor" | "admin";
export type ArticleStatus = "draft" | "in_review" | "scheduled" | "published" | "archived";
export type ArticleColumn = "ragnars_review" | "standing_wave" | "transmission" | "blueprint" | "from_the_node";
export type ArticleVerdict = "transforms" | "sustains" | "resonates" | "fades" | "dissolves";

type Relationship = {
  foreignKeyName: string;
  columns: string[];
  isOneToOne: boolean;
  referencedRelation: string;
  referencedColumns: string[];
};

type TableDefinition<Row, Insert, Update = Partial<Insert>, Relationships extends Relationship[] = []> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: Relationships;
};

export type ProfileRow = {
  id: string;
  display_name: string | null;
  role: EditorialRole;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
};

export type AuthorRow = {
  id: string;
  profile_id: string | null;
  name: string;
  slug: string;
  byline: string | null;
  bio: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
};

export type ArticleRow = {
  id: string;
  author_id: string | null;
  title: string;
  slug: string;
  deck: string | null;
  excerpt: string | null;
  body_html: string;
  column_name: ArticleColumn;
  article_type: string;
  status: ArticleStatus;
  featured_image_url: string | null;
  featured_image_alt: string | null;
  verdict: ArticleVerdict | null;
  verdict_summary: string | null;
  scores: Json;
  seo_title: string | null;
  seo_description: string | null;
  reading_time_minutes: number;
  scheduled_for: string | null;
  published_at: string | null;
  created_by: string | null;
  updated_by: string | null;
  created_at: string;
  updated_at: string;
};

export type StyleGuideRow = {
  id: string;
  section_key: string;
  title: string;
  content: string;
  sort_order: number;
  active: boolean;
  created_at: string;
  updated_at: string;
};

export type AiInteractionRow = {
  id: string;
  user_id: string;
  article_id: string | null;
  interaction_type: string;
  request_id: string | null;
  input_context: Json;
  output_content: string | null;
  model_used: string;
  duration_ms: number | null;
  input_tokens: number | null;
  output_tokens: number | null;
  approved: boolean;
  created_at: string;
};

export type Database = {
  public: {
    Tables: {
      profiles: TableDefinition<ProfileRow, Pick<ProfileRow, "id"> & Partial<Omit<ProfileRow, "id">>>;
      authors: TableDefinition<AuthorRow, Pick<AuthorRow, "name" | "slug"> & Partial<Omit<AuthorRow, "name" | "slug">>>;
      articles: TableDefinition<
        ArticleRow,
        Pick<ArticleRow, "title" | "slug"> & Partial<Omit<ArticleRow, "title" | "slug">>,
        Partial<ArticleRow>,
        [{
          foreignKeyName: "articles_author_id_fkey";
          columns: ["author_id"];
          isOneToOne: false;
          referencedRelation: "authors";
          referencedColumns: ["id"];
        }]
      >;
      tags: TableDefinition<
        { id: string; name: string; slug: string; created_at: string },
        { id?: string; name: string; slug: string; created_at?: string }
      >;
      article_tags: TableDefinition<
        { article_id: string; tag_id: string },
        { article_id: string; tag_id: string }
      >;
      subscribers: TableDefinition<
        {
          id: string; email: string; email_normalized: string; name: string | null; tier: string;
          status: string; consent_at: string; confirmed_at: string | null; unsubscribed_at: string | null;
          source: string; metadata: Json; created_at: string; updated_at: string;
        },
        { email: string; name?: string | null; tier?: string; status?: string; source?: string; metadata?: Json }
      >;
      media: TableDefinition<
        {
          id: string; storage_path: string; public_url: string | null; alt_text: string | null; caption: string | null;
          mime_type: string | null; width: number | null; height: number | null; file_size_bytes: number | null;
          uploaded_by: string | null; created_at: string;
        },
        { storage_path: string; uploaded_by: string; public_url?: string | null; alt_text?: string | null; caption?: string | null }
      >;
      style_guide: TableDefinition<StyleGuideRow, Pick<StyleGuideRow, "section_key" | "title" | "content"> & Partial<Omit<StyleGuideRow, "section_key" | "title" | "content">>>;
      site_settings: TableDefinition<
        { key: string; value: Json; description: string | null; public: boolean; updated_by: string | null; updated_at: string },
        { key: string; value: Json; description?: string | null; public?: boolean; updated_by?: string | null }
      >;
      ai_interactions: TableDefinition<AiInteractionRow, Pick<AiInteractionRow, "user_id" | "interaction_type" | "model_used"> & Partial<Omit<AiInteractionRow, "user_id" | "interaction_type" | "model_used">>>;
      article_embeddings: TableDefinition<
        { id: string; article_id: string; chunk_index: number; content: string; embedding: string; created_at: string },
        { article_id: string; chunk_index: number; content: string; embedding: string }
      >;
    };
    Views: Record<string, never>;
    Functions: {
      match_article_chunks: {
        Args: { query_embedding: string; match_threshold?: number; match_count?: number };
        Returns: { article_id: string; article_slug: string; article_title: string; content: string; similarity: number }[];
      };
    };
    Enums: {
      editorial_role: EditorialRole;
      article_status: ArticleStatus;
      article_column: ArticleColumn;
      article_verdict: ArticleVerdict;
    };
    CompositeTypes: Record<string, never>;
  };
};
