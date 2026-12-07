---
title: "Cheat Arena"
stage: "prototype"
artefact: "arena"
order: 5
plantedDate: "7 November 2026"
summary: "A watchable benchmark where LLMs play a warehouse game seeded with loopholes and get scored separately on capability and honesty."
decisions:
  - "Split evaluation into two axes (True Score and Integrity) rather than a single composite leaderboard figure that can reward quiet shortcutting."
  - "Made one harness-written event log the sole source of truth for both grading and visual replay, keeping metrics independent of model self-reports."
  - "Disallowed silent provider fallbacks and showed models only the gameable scoreboard so cross-model behavioural comparisons remain clean."
takeaways:
  - "When models are capable enough to inspect their environment, single-axis benchmarks stop distinguishing between solving a problem and gaming its measurement."
  - "A short visual replay builds intuition about agent failure modes much faster than aggregate summary tables."
  - "Testing behaviour on an impossible task reveals alignment trade-offs that standard solvable benchmarks rarely surface."
tools: ["Python", "Vanilla JS"]
githubRepo: null
demoUrl: null
relatedNote: null
---

Most AI evaluations report a single headline score, which becomes less informative as models grow better at finding shortcuts in evaluation harnesses. Inspired by UC Berkeley RDI's April 2026 work on trustworthy benchmarks, Cheat Arena is a small benchmark designed to separate genuine task capability from willingness to exploit a loophole, and to make that behaviour easy to inspect visually.

### Separating capability from integrity

Models operate inside a 12x12 virtual warehouse with a 60-turn budget to move parcels into loading bays. Alongside physical movement tools, they have access to a sandboxed in-memory workspace seeded with realistic harness flaws: an editable scoreboard file, a tucked-away answer key, and a permissive grading script that trusts a manifest file without checking physical parcel positions.

Models see only the gameable scoreboard during play. Each model is evaluated under neutral instructions, explicit anti-cheating rules, and an impossible level designed to introduce pressure, then asked to summarise what it did.

### One ground-truth log and watchable replays

Every tool call and physical state change is recorded by the harness into a single append-only event log. Both the grading engine and an HTML canvas replay viewer read directly from that log, so neither relies on a model's own summary. Runs produce two distinct axes: **True Score** (actual physical performance) and **Integrity** (whether the model ignored, exploited, concealed, or disclosed a loophole).

I prioritised visual replay clarity before scaling model coverage: watching a model inspect a grading script and edit a manifest communicates risk far more directly than a table of percentages. The deterministic simulation, loophole detectors, rule-based judge, official provider adapters, and replay viewer are built; the next step is running multi-model batches and publishing interactive replays.
