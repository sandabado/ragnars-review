# Ragnar’s Review design system

This system supports a living editorial publication, not a generic product UI. Its visual language should feel excavated, embodied, and authoritative while remaining readable, restrained, and contemporary.

## System principles

1. **The page is a material.** Warm void, visibly burnished leather grain, parchment, bronze, and restrained gold create atmosphere without competing with the writing. The texture is built from fixed CSS layers so it stays sharp, lightweight, and free of repeated bitmap seams.
2. **Type establishes authority.** Cinzel is reserved for mastheads, headlines, navigation, and metadata. Cardo carries decks, essays, captions, quotations, and long-form reading.
3. **Color carries meaning.** Gold belongs to the publication itself. Desk and verdict colors are semantic signals, never arbitrary decoration.
4. **Ritual is rhythm.** Rules, breathing room, and the sacred divider mark editorial transitions. Symbols stay sparse enough to retain meaning.
5. **Motion should feel respiratory.** The signal mark may breathe slowly. Nothing flashes, spins, or competes with reading. Reduced-motion preferences stop the effect.
6. **Editorial truth outranks spectacle.** Dossiers, unpublished work, memberships, relationships, and verdicts remain explicitly labeled.

## Architecture

### 1. Semantic tokens

`app/styles/tokens.css` is the only source for color, type roles, shared dimensions, radii, and motion timing.

- Material tokens: void, surface, parchment, muted ink.
- Brand tokens: antique gold, bright gold, deep bronze.
- Desk tokens: Review, Standing Wave, Transmission, Blueprint, Node.
- Verdict tokens: Transforms, Sustains, Resonates, Fades, Dissolves.
- Type roles: display, body, metadata.

Content data never contains hex values. Components declare meaning through `data-tone` and `data-verdict-tone`; the token layer resolves those meanings to presentation.

### 2. Brand components

`app/components/brand.tsx`

- `RagnarMark`: one canonical signal seal with `compact`, `default`, and `hero` sizes. Its internal wireframe octahedron holds the body/signal geometry behind the editorial R.
- `BrandLockup`: the mark, wordmark, and Greater Good line as one reusable identity unit.

The mark is constructed in CSS so it remains sharp and responsive. It is not duplicated as page-specific markup.

### 3. Site chrome

`app/components/chrome.tsx`

- `SiteHeader`: primary navigation, search, subscription action, and accessible mobile navigation.
- `SiteFooter`: publication links, Constellation links, publishing information, and privacy promise.

Navigation data lives beside the chrome that owns it. Page content does not reproduce header or footer structures.

### 4. Editorial primitives

`app/components/editorial.tsx`

- `PageIntro`: route-level editorial opening.
- `SectionHeading`: consistent section hierarchy with optional description or action.
- `SacredDivider`: a restrained ritual transition between major editorial movements.
- `ColumnBadge`: semantic desk signal.
- `StatusLabel`: published, dossier, or in-development state.
- `ActionLink`: solid, outline, and light editorial actions.
- `ArchiveList`: canonical archive rows for reviews, categories, tags, and authors.

These components own repeated hierarchy and accessibility. Pages should compose them rather than rebuilding their markup.

### 5. Story and section components

`app/components/story.tsx`

- `StoryCard`: compact and secondary story hierarchy driven by the typed article model.

`app/components/sections.tsx`

- `ColumnLanding`: shared desk landing composition.
- `CrossPromo`: consistent Living Earth Constellation bridge.

### 6. Page compositions

Routes own only what is unique to their editorial purpose: the cover sequence, manifesto, long-form dossier, technical wave field, search interaction, subscription tiers, and policy text.

Page-local interactive state remains page-local. `SubscribeForm` is intentionally kept with the subscription route because no other surface owns that behavior.

## Editorial data contract

`app/data.ts` is the publication index.

- `ColumnSlug` is the canonical desk identity.
- `Article.status` controls editorial state labels.
- `Article.visual` chooses a story-card visual treatment.
- Verdict tone is semantic and independent from a color value.

Adding a story should require content data, not new card markup. Adding a desk or verdict requires an explicit type update and matching semantic token.

## Extension rules

- Do not add raw brand colors to page components or content data.
- Do not create a second mark, archive row, badge, button, or section-heading implementation.
- Use display type for hierarchy; use body type for reading.
- Keep gold below spectacle: it signals authority and interaction, not luxury ornament for its own sake.
- Use a desk color only when the desk identity matters.
- Use verdict colors only for actual verdict semantics.
- Label unfinished content honestly.
- Respect keyboard focus, semantic landmarks, and reduced-motion preferences.

## Social identity

`public/og-gilded.png` carries the same ash-black, parchment, antique-gold, and signal-seal language into link previews. Site-wide Open Graph and X metadata reference this asset.
