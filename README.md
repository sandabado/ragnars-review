# Ragnar’s Review

Independent cultural criticism from Whole Body Press, Inc.

> Whatever the Greater Good Demands.

## Publication structure

- `/` — current issue and lead review
- `/reviews` — complete editorial archive
- `/standing-wave` — technical and frequency analysis
- `/about` — “Who Is Ragnar?” editorial manifesto
- `/subscribe` — reader and supporting-reader entry points

## Local development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev -- --port 3001
```

Validate the full publication with:

```bash
npm test
```

The publication’s semantic tokens, component layers, editorial contracts, and extension rules are documented in [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).

The current subscription interaction is a launch-preview experience. Ghost
membership and Stripe become the authoritative subscriber system when the
publication’s Ghost instance is provisioned.
