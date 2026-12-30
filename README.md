# InfluenceIQ

InfluenceIQ is a finished prototype dashboard for browsing and comparing bundled public-figure influence scores, built with React, Express and in-memory demo data.

<img src="generated-icon.png" width="112" alt="InfluenceIQ application icon">

## Run locally

You need Node.js and npm.

```sh
npm install
npm run dev
```

The development command runs `tsx server/index.ts`. Express serves the API and the Vite interface on port 5000. Use `npm run check` for the TypeScript check or `npm run build` for the production bundle.

## What works, and what is demo data

The source includes search, industry and trend filters, public-figure details, score breakdowns, social-profile displays and comparison views. `server/storage.ts` implements these reads with in-memory storage seeded from `server/demo-data.ts`.

The scores are sample data, not current facts about the people shown. This revision does not establish live social-network ingestion, verified influence measurement, persistent accounts or a connected production database. Restarting the process does not turn the bundled demo figures into a real analytics service.

## Licence and security

No `LICENSE` file is present; this README grants no reuse rights. Contact the team before copying or redistributing the code. Report sensitive issues privately using [SECURITY.md](SECURITY.md).
