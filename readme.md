# TCGNow

TCGNow is a collector focused archive for trading card collections and the sports people and teams represented in them. This branch is the first multi-page website draft. It uses sample display records and keeps account, search, comparison, and collection actions as visual prototypes.

## Run locally

```bash
npm install
npm run dev
```

The site is built with Next.js, React, and Tailwind CSS. The frontend draft does not connect to a database or API. Neo4j routes, the card importer, and database client packages have been removed while the future data model is being reconsidered.

## Pages in this draft

- Home, collections, collection details, and card details
- Player and team directories and profiles
- Collection comparison and Topps Now
- Account, settings, privacy, and about
- Archived leaderboard placeholder

## Existing source material

Files under `public/data/` are retained as source assets for future catalog work. Where present, PDF files can be opened directly from the collection page. The sample card rows and profile facts shown in the UI are illustrative and are not verified catalog records.
