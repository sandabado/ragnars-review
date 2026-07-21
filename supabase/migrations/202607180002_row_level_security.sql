-- Least-privilege RLS. Public readers can only see published work.
-- Editorial writes require a contributor, editor, or admin profile.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create or replace function private.current_editorial_role()
returns public.editorial_role
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select role from public.profiles where id = (select auth.uid())),
    'viewer'::public.editorial_role
  );
$$;

create or replace function private.can_contribute()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.current_editorial_role() in ('contributor', 'editor', 'admin');
$$;

create or replace function private.can_publish()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.current_editorial_role() in ('editor', 'admin');
$$;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.current_editorial_role() = 'admin';
$$;

alter table public.profiles enable row level security;
alter table public.authors enable row level security;
alter table public.articles enable row level security;
alter table public.tags enable row level security;
alter table public.article_tags enable row level security;
alter table public.subscribers enable row level security;
alter table public.media enable row level security;
alter table public.style_guide enable row level security;
alter table public.site_settings enable row level security;
alter table public.ai_interactions enable row level security;

create policy "profiles_read_self_or_editor" on public.profiles for select to authenticated
using ((select auth.uid()) = id or (select private.can_publish()));
create policy "profiles_update_self" on public.profiles for update to authenticated
using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "authors_public_read" on public.authors for select to anon, authenticated using (true);
create policy "authors_editor_manage" on public.authors for all to authenticated
using ((select private.can_publish())) with check ((select private.can_publish()));

create policy "articles_public_read_published" on public.articles for select to anon, authenticated
using (status = 'published' and published_at <= now());
create policy "articles_editorial_read" on public.articles for select to authenticated
using ((select private.can_contribute()));
create policy "articles_contributor_insert" on public.articles for insert to authenticated
with check (
  (select private.can_contribute())
  and created_by = (select auth.uid())
  and (status not in ('published', 'scheduled') or (select private.can_publish()))
);
create policy "articles_contributor_update" on public.articles for update to authenticated
using (
  (select private.can_publish())
  or (created_by = (select auth.uid()) and (select private.can_contribute()))
)
with check (
  (select private.can_contribute())
  and updated_by = (select auth.uid())
  and (status not in ('published', 'scheduled') or (select private.can_publish()))
);
create policy "articles_editor_delete" on public.articles for delete to authenticated
using ((select private.can_publish()));

create policy "tags_public_read" on public.tags for select to anon, authenticated using (true);
create policy "tags_editor_manage" on public.tags for all to authenticated
using ((select private.can_publish())) with check ((select private.can_publish()));
create policy "article_tags_public_read" on public.article_tags for select to anon, authenticated
using (exists (
  select 1 from public.articles a
  where a.id = article_tags.article_id and a.status = 'published' and a.published_at <= now()
));
create policy "article_tags_editorial_manage" on public.article_tags for all to authenticated
using ((select private.can_contribute())) with check ((select private.can_contribute()));

create policy "subscribers_public_signup" on public.subscribers for insert to anon, authenticated
with check (tier = 'reader' and status = 'pending' and source in ('website', 'article', 'footer'));
create policy "subscribers_editor_manage" on public.subscribers for all to authenticated
using ((select private.can_publish())) with check ((select private.can_publish()));

create policy "media_editorial_read" on public.media for select to authenticated
using ((select private.can_contribute()));
create policy "media_editorial_insert" on public.media for insert to authenticated
with check ((select private.can_contribute()) and uploaded_by = (select auth.uid()));
create policy "media_editor_manage" on public.media for update to authenticated
using ((select private.can_publish())) with check ((select private.can_publish()));
create policy "media_editor_delete" on public.media for delete to authenticated
using ((select private.can_publish()));

create policy "style_guide_editorial_read" on public.style_guide for select to authenticated
using ((select private.can_contribute()));
create policy "style_guide_editor_manage" on public.style_guide for all to authenticated
using ((select private.can_publish())) with check ((select private.can_publish()));

create policy "site_settings_public_read" on public.site_settings for select to anon, authenticated
using (public = true);
create policy "site_settings_editor_read" on public.site_settings for select to authenticated
using ((select private.can_publish()));
create policy "site_settings_admin_manage" on public.site_settings for all to authenticated
using ((select private.is_admin())) with check ((select private.is_admin()));

create policy "ai_interactions_own_read" on public.ai_interactions for select to authenticated
using (user_id = (select auth.uid()) or (select private.can_publish()));
create policy "ai_interactions_own_insert" on public.ai_interactions for insert to authenticated
with check (user_id = (select auth.uid()) and (select private.can_contribute()));
create policy "ai_interactions_editor_update" on public.ai_interactions for update to authenticated
using ((select private.can_publish())) with check ((select private.can_publish()));

revoke all on all tables in schema public from anon, authenticated;
grant select on public.authors, public.tags to anon, authenticated;
grant select on public.articles, public.article_tags, public.site_settings to anon, authenticated;
grant insert on public.subscribers to anon, authenticated;
grant select, insert, update, delete on public.authors, public.articles, public.tags, public.article_tags to authenticated;
grant select, insert, update, delete on public.subscribers, public.media, public.style_guide, public.site_settings, public.ai_interactions to authenticated;
grant select on public.profiles to authenticated;
grant update (display_name, avatar_url) on public.profiles to authenticated;

revoke all on function private.current_editorial_role() from public, anon;
revoke all on function private.can_contribute() from public, anon;
revoke all on function private.can_publish() from public, anon;
revoke all on function private.is_admin() from public, anon;
grant usage on schema private to authenticated;
grant execute on function private.current_editorial_role() to authenticated;
grant execute on function private.can_contribute() to authenticated;
grant execute on function private.can_publish() to authenticated;
grant execute on function private.is_admin() to authenticated;
