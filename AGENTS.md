<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ
from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before
writing any code. Heed deprecation notices.

## Seed data population

When implementing a field marked `Select list → path`, create or update
the file at that path and populate it with realistic values matching the
field description in BRIEF-MVP.md. Do not hard-code values inline in
components — always import from /lib/seed-data/.

## File structure rules

- Seed data lives in /lib/seed-data/ — one file per industry/domain
- Shared fields (mood, style, audience, colour) live in /lib/seed-data/shared-fields.ts
- Components import from seed files, never define values inline
- New seed files export a named const array, typed with a shared FieldOption interface

## Prompt assembly rules

- LLM-sourced fields are generated once per session and cached in component state
- Static seed fields are resolved client-side before the API call
- The API call receives only resolved values — never raw field keys
- Output must read as a natural-language brief, not a list of attributes

## Persistence

- Client-side persistence (e.g. localStorage) for saved/favourited prompts is in scope
- A real database is not — localStorage is the storage layer until a backing
  store is explicitly scoped
- Persistence helpers must be testable without a browser: accept an injectable
  storage interface rather than reading `window.localStorage` directly inside
  the logic, and only resolve the real `localStorage` at the call site

## Do not

- Invent field values not present in seed files or BRIEF-MVP.md
- Add auth or a backing database (out of MVP scope)
- Create canvas or drawing functionality (out of MVP scope)
<!-- END:nextjs-agent-rules -->