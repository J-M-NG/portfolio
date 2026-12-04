---
title: "Drift"
stage: "branch"
artefact: "compass"
plaque: "Zero streaks, zero guilt, zero notifications."
underside: "Shipped an interactive Demo Mode before OAuth so visitors can test the check-in tone in ten seconds instead of bouncing at a login wall."
species: "staghorn"
posX: 46
posY: 85
plantedDate: "26 November 2026"
summary: "A calm, low-effort daily journal that turns passive signals into tap-first check-in prompts, with an interactive Demo Mode."
decisions:
  - "Built an interactive Demo Mode first with editable mock signals and offline prompt fallbacks so visitors can try the flow without OAuth."
  - "Used an open notebook layout with zero streaks or productivity scores to avoid turning reflection into another guilt-inducing tracker."
takeaways:
  - "Shipping Demo Mode before live integrations made it much easier to test prompt tone and mobile tap-first ergonomics."
  - "Separating semantic memory (pgvector) from the daily check-in view keeps the writing surface calm while still surfacing past context."
tools: ["TypeScript", "Preact", "J-M-NG/ui-kit", "Supabase"]
githubRepo: "J-M-NG/drift-journal"
demoUrl: "https://j-m-ng.github.io/drift-journal/"
relatedNote: null
---

Most journalling apps fail because a blank page at the end of the day feels like homework. Drift is a calm, minimal daily journal that drafts tap-first check-in prompts from passive signals rather than asking you to write an essay from scratch.

Phase 1 is live as a four-view Preact and TypeScript app (`Today`, `Past days`, `Ask`, `Looking back`) on `J-M-NG/ui-kit` with an interactive Demo Mode, PWA support, Markdown export, and `pgvector` semantic memory. Next up is wiring in live personal connectors once prompt quality is locked in.
