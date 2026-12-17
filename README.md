# AI-UPSC-Preparation-Platform
AI-powered UPSC preparation platform featuring intelligent tutoring, interactive classes, Prelims and Mains practice, current affairs, personalised revision and interview preparation.

## Current Affairs

`/current-affairs` gathers examination-relevant news, sorted by the UPSC syllabus, with a calendar for any day since 2020. `/current-affairs/resources` lists the primary sources, magazines, reports and indices to read alongside it.

**Sources.** About 25 direct feeds (The Hindu, Indian Express, BusinessLine, Business Standard, Mint, Down To Earth, Mongabay, LiveLaw, Bar & Bench, RBI, UN News, All India Radio, Sansad TV) and 36 Google News searches: official sites (PIB, Parliament, PRS, MEA, RBI, SEBI, NITI Aayog, ISRO, ECI, WHO), UPSC digests and each area of the syllabus. Configuration is in `lib/current-affairs/sources.ts`.

**Licences.** Newspaper feeds and Google News are offered for personal, non-commercial use. Before charging for the platform, get the publishers' permission or a licensed news API, or set `CURRENT_AFFAIRS_SOURCES=public` to read government and UN sources only. This is a summary, not legal advice.

**Archive.** Every story found is saved under its day in `.data/current-affairs/` (or `CURRENT_AFFAIRS_DATA_DIR`), so a day keeps its stories after they drop off the feeds. Older days are filled from news search.

**Keeping it current.** On a long-running server (`npm start`, a container or a VM) a collector runs every 15 minutes. On serverless hosts, call `/api/current-affairs/collect` from a scheduled job with `CRON_SECRET`, and point `CURRENT_AFFAIRS_DATA_DIR` at lasting storage. The app needs a Node.js server; it cannot be exported as a static site.

**AI study notes.** With `ANTHROPIC_API_KEY` set, the day's top 60 stories each get a summary, why it matters, Prelims facts and a Mains question (Claude Opus 5.5, about 20 stories per request). Notes are written once and saved, and they also set aside stories the keyword rules let through but that are not examinable.

See `.env.example` for every setting.
