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

## Members and the vault

There are two kinds of account, kept apart on purpose:

- **Users** are CMS administrators. They sign in at `/admin` with email and password.
- **Members** are everyone else. They sign in on the site with Discord, at `/vault`.

A member is created as a **Petitioner** the first time they sign in. Open **The Order → Members** in the admin and set their rank to grant access:

| Rank                      | Sees                               | May record items |
| ------------------------- | ---------------------------------- | ---------------- |
| Visitor, Petitioner       | Items on display                   | No               |
| Bloomwarder, Thornwarder  | On display and members-only        | Yes              |
| Emberwarder, Rosewarder   | Everything, including inner circle | Yes              |

Members record items at `/vault/new`: a name, kind, rarity (common to legendary), origin, roleplay account, who may see it, its fate (kept or denied), and optionally an image (PNG, JPEG or WebP, up to 8 MB). Signed-in members can change the character name they are shown by, on the vault page. They can amend their own entries; the inner circle can amend any. Uploaded images are converted to WebP, scaled down and stored under a random name; the media list is closed to the public, so a restricted image can only be loaded by someone who was shown it. Administrators manage everything, including removal, under **The Order → Vault Items**.

A change of rank applies on the member's next page load. Deleting a member signs them out.

### Petitions

A signed-in Petitioner can ask to join at `/petition`: the name they are known by, who they are, and why the Rose should notice them. Petitions appear under **The Order → Petitions**. Set the status to Accepted or Declined to answer one; an optional answer is shown to the petitioner. Accepting does not change rank, so raise the member under **Members** as well. A member can have one pending petition at a time, and may ask again after a decline.

### Discord setup

1. Create an application at https://discord.com/developers/applications.
2. Under **OAuth2**, add the redirect `<SITE_URL>/auth/discord/callback` (locally: `http://localhost:3000/auth/discord/callback`).
3. Copy the client ID and client secret into `.env` as `DISCORD_CLIENT_ID` and `DISCORD_CLIENT_SECRET`, and set `SITE_URL`.

Only the `identify` scope is requested: the site stores the Discord user ID and username, nothing else. For automated tests, `DISCORD_API_URL` can point the flow at a stand-in server.

## Scripts

| Script                       | What it does                                                    |
| ---------------------------- | --------------------------------------------------------------- |
| `npm run dev`                | Start the dev server                                            |
| `npm run build` / `start`    | Production build and serve                                      |
| `npm run lint` / `lint:fix`  | ESLint across the project                                       |
| `npm run typecheck`          | TypeScript type check                                           |
| `npm test`                   | Unit tests for the vault access rules                           |
| `npm run generate:types`     | Generate `src/payload-types.ts` from the Payload config         |
| `npm run generate:importmap` | Regenerate the admin import map (run after adding admin components) |

## Structure

```
src/
  app/
    (frontend)/      public splash page, vault and Discord sign-in (Tailwind)
    (payload)/       Payload admin and REST/GraphQL API routes
  collections/       Users (admins), Members (Discord), VaultItems, Media
  globals/           OrderLore: all splash page content
  components/        Sigil, Nav, Section, Ambient backdrop
  content/lore.ts    types and default in-character copy
  content/vault.ts   ranks, visibility levels and clearance rules
  lib/getLore.ts     loads lore from Payload, with fallback to the defaults
  lib/session.ts     signed member session cookie
  lib/discord.ts     Discord OAuth2
  lib/vault.ts       vault queries filtered by clearance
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
- **sharp 0.35.** The project uses the same sharp release as Next.js. With two different releases installed, loading the second one crashes the server on Windows.
- **TypeScript 6.0, not 7.** typescript-eslint, and therefore `eslint-config-next`, supports TypeScript below 6.1.

## Database and deployment

Local development uses SQLite (`DATABASE_URL=file:./scarlet-rose.db`). In development, Payload updates the database schema automatically. For production:

1. Use Postgres if you can: swap `@payloadcms/db-sqlite` for `@payloadcms/db-postgres` in `src/payload.config.ts`.
2. Create and run migrations: `npm run payload migrate:create`, then `npm run payload migrate`.
3. Store uploads somewhere other than local disk on serverless hosts (for example `@payloadcms/storage-s3`).

---

Fan-made. Not affiliated with or endorsed by Blizzard Entertainment.
