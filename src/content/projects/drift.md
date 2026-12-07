---
title: "Drift"
stage: "mvp"
artefact: "tiles"
order: 2
plantedDate: "26 November 2026"
summary: "A calm, low-effort daily journal that turns passive signals into tap-first check-in prompts, with an interactive Demo Mode."
decisions:
  - "Shipped an interactive Demo Mode with editable mock signals and offline fallbacks before full OAuth wiring, validating prompt tone and mobile ergonomics without putting visitors behind a login wall."
  - "Excluded streaks, scores, and social features deliberately so missing days carries no friction and reflection does not become a metric."
  - "Kept the client and lightweight serverless routes in strict TypeScript rather than splitting languages while the backend stays small."
takeaways:
  - "Lowering the starting friction of reflection from a blank page to reacting to a light draft changes whether the habit actually holds on tired evenings."
  - "Visual framing shapes product tone as much as copy: dropping bordered cards shifted the feel from a productivity tool to a personal notebook."
  - "Separating semantic retrieval (Ask) from the daily check-in screen keeps evening capture uncluttered while still making older context useful."
tools: ["TypeScript", "Preact", "J-M-NG/ui-kit", "Supabase"]
githubRepo: "J-M-NG/drift-journal"
demoUrl: "https://j-m-ng.github.io/drift-journal/"
relatedNote: null
---

Most journalling apps fail on activation energy rather than features. Facing a blank text box at the end of a long day feels like work, and the moment a user misses two days, streak counters and reminder badges turn reflection into an obligation.

Drift approaches the problem from the opposite direction: using light passive context from the day (such as music listened to or calendar activity) and a small language model to draft a few tap-first prompts, so checking in takes under a minute and requires almost no writing unless you want to expand.

### Product stance

Two deliberate omissions shape how the app feels. First, there are no streaks, productivity scores, or social feeds. Alongside brief text check-ins, Drift includes a private random-interval daily photo prompt and a simple month calendar so looking back feels visual and unpressured.

Second, an early prototype wrapped every prompt in bordered cards, which immediately gave a personal journal the tone of a business dashboard. Moving to an open, cardless layout on `J-M-NG/ui-kit` made the interface feel closer to a quiet notebook.

### Proving the loop before OAuth

Integrating personal data sources (Spotify, Google Calendar, Apple Health) adds substantial setup friction before you even know whether the core interaction feels right. I built a complete interactive Demo Mode first, with realistic sample days, editable mock signals, and offline fallbacks, so both testing and first-time visits focus on prompt quality rather than login flows.

Phase 1 runs as a four-view Preact and TypeScript app (`Today`, `Past days`, `Ask`, `Looking back`) backed by Supabase `pgvector` semantic search across past entries. Spotify OAuth is wired as the first live signal source, with further connectors sequenced behind prompt refinement.
