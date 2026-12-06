# The Order of the Scarlet Rose

A lore splash page for a roleplay order on *World of Warcraft: Forever*.
Dark, minimalist, frosted-glass design. All text can be edited in the Payload admin.

**Stack:** Next.js 16 · React 19 · Payload CMS 3 · Tailwind CSS 4 · TypeScript 6 · ESLint 9 (flat config)

## Getting started

Requires Node.js 22.23.5+, 24.22.3+ or 26.13.1+ (the range Payload 3.94 supports).

```bash
cp .env.example .env          # then set PAYLOAD_SECRET
npm install
npm run generate:importmap
npm run generate:types
npm run dev
```

On Windows, keep the project in a short path (for example `C:devscarlet-rose`). Long paths are off by default, and `npm install` fails when a nested binary such as esbuild ends up past 260 characters.

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin (create the first user on your first visit)

In the admin, open **Globals → Order Lore** to edit the hero, creed, ranks, branches, closing quote and recruitment text.
Saving refreshes the home page right away. Until the lore has been saved once, the page shows the default copy from `src/content/lore.ts`.

## Scripts

| Script                       | What it does                                                    |
| ---------------------------- | --------------------------------------------------------------- |
| `npm run dev`                | Start the dev server                                            |
| `npm run build` / `start`    | Production build and serve                                      |
| `npm run lint` / `lint:fix`  | ESLint across the project                                       |
| `npm run typecheck`          | TypeScript type check                                           |
| `npm run generate:types`     | Generate `src/payload-types.ts` from the Payload config         |
| `npm run generate:importmap` | Regenerate the admin import map (run after adding admin components) |

## Structure

```
src/
  app/
    (frontend)/      public splash page (Tailwind)
    (payload)/       Payload admin and REST/GraphQL API routes
  collections/       Users, Media
  globals/           OrderLore: all splash page content
  components/        Sigil, Nav, Section, Ambient backdrop
  content/lore.ts    types and default in-character copy
  lib/getLore.ts     loads lore from Payload, with fallback to the defaults
  payload.config.ts
```

## Linting

`eslint.config.mjs` combines three recommended configs:

1. `@eslint/js` recommended
2. `eslint-config-next/core-web-vitals`: Next.js, React, React Hooks, jsx-a11y and import rules
3. `eslint-config-next/typescript`: typescript-eslint recommended

It also adds a few rules of its own: consistent type imports, unused variables prefixed with `_` are ignored, and `no-console` warns except for `console.warn` and `console.error`.

### Version notes

- **ESLint 9, not 10.** `eslint-config-next` depends on `eslint-plugin-react` and `eslint-plugin-import`, and neither supports ESLint 10 yet. Upgrade once they do.
- **TypeScript 6.0, not 7.** typescript-eslint, and therefore `eslint-config-next`, supports TypeScript below 6.1.

## Database and deployment

Local development uses SQLite (`DATABASE_URL=file:./scarlet-rose.db`). In development, Payload updates the database schema automatically. For production:

1. Use Postgres if you can: swap `@payloadcms/db-sqlite` for `@payloadcms/db-postgres` in `src/payload.config.ts`.
2. Create and run migrations: `npm run payload migrate:create`, then `npm run payload migrate`.
3. Store uploads somewhere other than local disk on serverless hosts (for example `@payloadcms/storage-s3`).

---

Fan-made. Not affiliated with or endorsed by Blizzard Entertainment.
