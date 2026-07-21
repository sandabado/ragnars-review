# Editorial platform architecture

## Provider boundary

The publication remains server-renderable with no third-party credentials. Supabase and OpenAI are activated only when their environment contracts are complete.

- Confirmed Supabase ref: `tbzhcncsfjagqaghucfp`
- Public URL: `https://tbzhcncsfjagqaghucfp.supabase.co`
- Local studio: `/dashboard`
- AI surface: `/dashboard/voice-engine`

The checked-in `.env.example` contains no secrets. Use a local `.env.local` for the publishable Supabase key and server-only OpenAI key. Use the current Supabase `sb_secret_*` key only for maintenance workflows that explicitly require RLS bypass; the application does not need it for routine editorial work.

## State model

| State | Public site | Dashboard | Writes | Voice engine |
| --- | --- | --- | --- | --- |
| Providers unconfigured | Fully available | Read-only preview | Disabled | Disabled |
| Supabase configured, signed out | Fully available | Login redirect | Disabled | Disabled |
| Authenticated viewer | Fully available | Access denied | Disabled | Disabled |
| Contributor | Fully available | Own drafts + editorial context | Draft workflow | Available |
| Editor/Admin | Fully available | Full newsroom | Publish/manage | Available |

## Database deployment

Migrations are intentionally checked in but are not auto-applied. Review, link, and push explicitly:

```bash
supabase link --project-ref tbzhcncsfjagqaghucfp
supabase db push --dry-run
supabase db push
```

After the first editor signs in, promote that profile through a trusted SQL session:

```sql
update public.profiles
set role = 'admin'
where id = '<auth-user-uuid>';
```

Routine clients cannot change the `role` column.

## Content migration

The current `app/data.ts` content remains the public fallback until database records are published. This avoids a flag day: the newsroom can be commissioned and seeded before public rendering is switched to Supabase.

## AI boundary

The Ragnar Voice Engine uses the OpenAI Responses API with `store: false`, server-side credentials, bounded inputs, and explicit SSE events. The configured model defaults to the specification’s `gpt-4o`, while `OPENAI_MODEL` permits an intentional production pin later. Style-guide records and authenticated pgvector retrieval enrich the prompt; failure of retrieval must never bypass auth or prevent the editor from working with the base house style.
