# TCGNow

TCGNow is a collector focused archive for trading card collections and the sports people and teams represented in them. The interface now shows empty catalogue states instead of invented sample records while the real catalogue is being connected.

## Run locally

```bash
npm install
npm run dev
```

The site is built with Next.js, React, and Tailwind CSS. Neo4j routes and the old database client were removed as the project moved to a relational data model.

## Backend foundation

The application backend uses Neon PostgreSQL, Drizzle ORM, and Better Auth. Set the values from `.env.example` in an untracked `.env.local` file, then create the database schema:

```bash
npm run db:generate
npm run db:migrate
npm run db:import
```

The public API currently provides `GET /api/collections` (`q`, `sport` filters) and `GET /api/cards` (`collection`, optional `edition`, `q`, `page`, and `limit`). Signed-in collectors can use `GET` and `PUT /api/me/collection` to read and update owned-card quantities. Better Auth handles email/password sessions under `/api/auth/*`. Collection and card routes return HTTP 503 until `NEON_DATABASE_URL` is configured.

The Drizzle schema covers sports, publishers, collections, country editions, subcollections, cards and their edition-specific overrides, players, teams, player/team history, account sessions, owned cards, and public database notices. `db:import` idempotently imports the existing per-collection JSON checklists under `public/data` and creates a default edition for each source list. Player and team facts remain unset unless the source data explicitly provides them; the raw fields are retained in each card's attributes.

## Pages in this draft

- Home, collections, collection details, and card details
- Player and team directories and profiles
- Collection comparison and Topps Now
- Account, settings, privacy, and about
- Archived leaderboard

## Existing source material

Files under `public/data/` contain the collected checklist JSON and binder material source files. These are preserved as the source dataset and imported into Neon with `npm run db:import`; they are not placeholder data. The website pages currently display empty states until catalogue records are connected to those views.
