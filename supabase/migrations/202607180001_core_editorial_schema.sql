-- Ragnar's Review: core editorial data model
-- Target project: tbzhcncsfjagqaghucfp

create extension if not exists pgcrypto with schema extensions;

do $$ begin
  create type public.editorial_role as enum ('viewer', 'contributor', 'editor', 'admin');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.article_status as enum ('draft', 'in_review', 'scheduled', 'published', 'archived');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.article_column as enum ('ragnars_review', 'standing_wave', 'transmission', 'blueprint', 'from_the_node');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.article_verdict as enum ('transforms', 'sustains', 'resonates', 'fades', 'dissolves');
exception when duplicate_object then null;
end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role public.editorial_role not null default 'viewer',
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.authors (
  id uuid primary key default extensions.gen_random_uuid(),
  profile_id uuid unique references public.profiles(id) on delete set null,
  name text not null,
  slug text not null unique,
  byline text,
  bio text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default extensions.gen_random_uuid(),
  author_id uuid references public.authors(id) on delete set null,
  title text not null,
  slug text not null unique,
  deck text,
  excerpt text,
  body_html text not null default '',
  column_name public.article_column not null default 'ragnars_review',
  article_type text not null default 'review',
  status public.article_status not null default 'draft',
  featured_image_url text,
  featured_image_alt text,
  verdict public.article_verdict,
  verdict_summary text,
  scores jsonb not null default '{}'::jsonb,
  seo_title text,
  seo_description text,
  reading_time_minutes integer not null default 1 check (reading_time_minutes > 0),
  scheduled_for timestamptz,
  published_at timestamptz,
  created_by uuid references public.profiles(id) on delete set null,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint published_articles_have_a_date check (status <> 'published' or published_at is not null),
  constraint scheduled_articles_have_a_date check (status <> 'scheduled' or scheduled_for is not null)
);

create index if not exists articles_status_published_idx on public.articles(status, published_at desc);
create index if not exists articles_column_idx on public.articles(column_name, status, published_at desc);
create index if not exists articles_author_idx on public.articles(author_id);

create table if not exists public.tags (
  id uuid primary key default extensions.gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.article_tags (
  article_id uuid not null references public.articles(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  primary key (article_id, tag_id)
);

create table if not exists public.subscribers (
  id uuid primary key default extensions.gen_random_uuid(),
  email text not null,
  email_normalized text generated always as (lower(trim(email))) stored,
  name text,
  tier text not null default 'reader',
  status text not null default 'pending',
  consent_at timestamptz not null default now(),
  confirmed_at timestamptz,
  unsubscribed_at timestamptz,
  source text not null default 'website',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint subscribers_email_unique unique (email_normalized),
  constraint subscribers_email_shape check (position('@' in email_normalized) > 1)
);

create table if not exists public.media (
  id uuid primary key default extensions.gen_random_uuid(),
  storage_path text not null unique,
  public_url text,
  alt_text text,
  caption text,
  mime_type text,
  width integer,
  height integer,
  file_size_bytes bigint,
  uploaded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.style_guide (
  id uuid primary key default extensions.gen_random_uuid(),
  section_key text not null unique,
  title text not null,
  content text not null,
  sort_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  description text,
  public boolean not null default false,
  updated_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now()
);

create table if not exists public.ai_interactions (
  id uuid primary key default extensions.gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  article_id uuid references public.articles(id) on delete set null,
  interaction_type text not null,
  request_id text,
  input_context jsonb not null default '{}'::jsonb,
  output_content text,
  model_used text not null,
  duration_ms integer,
  input_tokens integer,
  output_tokens integer,
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists ai_interactions_user_created_idx on public.ai_interactions(user_id, created_at desc);
create index if not exists ai_interactions_article_idx on public.ai_interactions(article_id, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles for each row execute function public.set_updated_at();
drop trigger if exists authors_set_updated_at on public.authors;
create trigger authors_set_updated_at before update on public.authors for each row execute function public.set_updated_at();
drop trigger if exists articles_set_updated_at on public.articles;
create trigger articles_set_updated_at before update on public.articles for each row execute function public.set_updated_at();
drop trigger if exists subscribers_set_updated_at on public.subscribers;
create trigger subscribers_set_updated_at before update on public.subscribers for each row execute function public.set_updated_at();
drop trigger if exists style_guide_set_updated_at on public.style_guide;
create trigger style_guide_set_updated_at before update on public.style_guide for each row execute function public.set_updated_at();
drop trigger if exists site_settings_set_updated_at on public.site_settings;
create trigger site_settings_set_updated_at before update on public.site_settings for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
