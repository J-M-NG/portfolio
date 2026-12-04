---
title: "Obsidian Agent Hub"
stage: "branch"
artefact: "prism"
plaque: "Stopped repeating myself award, 2026."
underside: "Two-tier lazy loading: project README plus the top 35 lines of log.md. Agents perform far better when you do not dump 40 files into context."
species: "kelp"
posX: 14
posY: 96
plantedDate: "7 November 2026"
summary: "A private Obsidian vault shared across my repos so new AI sessions don't start from scratch."
decisions:
  - "Enforced two-tier lazy loading (README plus the top 35 lines of log.md) instead of indexing the whole vault into every session prompt."
  - "Kept logs and decisions append-only rather than rewriting history so context stays auditable across tools."
takeaways:
  - "Loading only the project README and the top 35 lines of log.md at startup keeps context small without losing track of recent work."
  - "Keeping one shared lessons file across projects stops me hitting the same bugs twice."
tools: ["Obsidian", "Markdown", "Git"]
githubRepo: null
demoUrl: null
relatedNote: null
---

I got tired of re-explaining project goals, past decisions, and recurring quirks every time I started a new coding session. This private vault holds a short README, an append-only log, decision notes, and one cross-project lessons file for everything I'm working on.
