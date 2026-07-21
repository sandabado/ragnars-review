-- RAG support is deliberately isolated so core publishing works without embeddings.
create extension if not exists vector with schema extensions;

create table if not exists public.article_embeddings (
  id uuid primary key default extensions.gen_random_uuid(),
  article_id uuid not null references public.articles(id) on delete cascade,
  chunk_index integer not null,
  content text not null,
  embedding extensions.vector(1536) not null,
  created_at timestamptz not null default now(),
  unique (article_id, chunk_index)
);

create index if not exists article_embeddings_article_idx on public.article_embeddings(article_id);
create index if not exists article_embeddings_hnsw_idx
on public.article_embeddings using hnsw (embedding extensions.vector_cosine_ops);

alter table public.article_embeddings enable row level security;
create policy "embeddings_editorial_read" on public.article_embeddings for select to authenticated
using ((select private.can_contribute()));
create policy "embeddings_editor_manage" on public.article_embeddings for all to authenticated
using ((select private.can_publish())) with check ((select private.can_publish()));

grant select, insert, update, delete on public.article_embeddings to authenticated;

create or replace function public.match_article_chunks(
  query_embedding extensions.vector(1536),
  match_threshold float default 0.72,
  match_count integer default 5
)
returns table (
  article_id uuid,
  article_slug text,
  article_title text,
  content text,
  similarity float
)
language sql
stable
security invoker
set search_path = ''
as $$
  select
    e.article_id,
    a.slug,
    a.title,
    e.content,
    1 - (e.embedding <=> query_embedding) as similarity
  from public.article_embeddings e
  join public.articles a on a.id = e.article_id
  where (select private.can_contribute())
    and 1 - (e.embedding <=> query_embedding) >= match_threshold
  order by e.embedding <=> query_embedding
  limit least(match_count, 12);
$$;

revoke all on function public.match_article_chunks(extensions.vector, float, integer) from public, anon;
grant execute on function public.match_article_chunks(extensions.vector, float, integer) to authenticated;
