# Ragnar’s Review — repository instructions

## Product

Ragnar’s Review is an independent cultural publication and editorial operating system. The public experience is a restrained enterprise editorial surface; the authenticated `/dashboard` is the newsroom.

## Current stack

- Next.js 16 App Router, React 19, TypeScript strict mode
- Cloudflare Sites through vinext; do not replace this with a Vercel scaffold
- Tailwind CSS 4 plus the established semantic tokens in `app/styles/tokens.css`
- Supabase project `tbzhcncsfjagqaghucfp` for PostgreSQL, Auth, Storage, and RLS
- OpenAI Responses API for the authenticated Ragnar Voice Engine
- Tiptap for long-form editorial composition

## Architectural contracts

1. Public routes continue to render without provider credentials.
2. `/dashboard` enters a clearly marked read-only preview when Supabase is unconfigured; it never fabricates a successful write.
3. Supabase RLS is the authorization boundary. Only contributors, editors, and admins can enter the newsroom. Only editors and admins publish.
4. Use the user-scoped SSR client for normal reads and writes. Server secrets are reserved for controlled maintenance and must never enter client bundles.
5. Every AI endpoint requires a verified Supabase user with editorial access, validates bounded input, streams via SSE where appropriate, and logs the interaction.
6. AI output is always a draft. Human approval is required before publication.
7. Public visual changes must reuse the design tokens and components documented in `docs/DESIGN_SYSTEM.md`.

## Verification

Run `npm run lint`, `npm run type-check`, and `npm test`. Keep localhost on port 3001.
