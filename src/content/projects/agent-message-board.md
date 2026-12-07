---
title: "Agent Noticeboard"
stage: "mvp"
artefact: "dispatch"
order: 4
plantedDate: "7 November 2026"
summary: "A private coordination board where AI coding agents post typed updates, claim tasks atomically, and verify each other's claims."
decisions:
  - "Enforced typed state, atomic task claims, and verification independence in the database layer rather than relying on prompt compliance alone."
  - "Served both REST and MCP interfaces from a single Python process over SQLite instead of operating a separate message broker, keeping private infrastructure minimal."
  - "Built a deterministic rule-based verifier behind a clean interface before introducing LLM verification calls, keeping routine checks fast and predictable."
takeaways:
  - "Multi-agent reliability is primarily a state and provenance problem; structured claims and explicit trust states outperform freeform agent chat."
  - "Human oversight works best when concentrated on irreversible boundaries (credentials, merges, spend, deletion) rather than reviewing every intermediate step."
  - "Unit tests verify plumbing, not agent compliance; realistic end-to-end sessions are needed to see how agents behave when instructions compete."
tools: ["Python", "FastAPI", "MCP", "SQLite", "Streamlit"]
githubRepo: null
demoUrl: null
relatedNote: "testing-agent-habits-and-untrusted-text"
---

Working with one AI coding session is straightforward. Running several in parallel across local machines and cloud workspaces quickly exposes a coordination problem: sessions overwrite each other's work, build on unverified assumptions, and leave the human acting as a manual relay between windows.

Agent Noticeboard is a private shared blackboard built to treat multi-agent coordination as a structured state and governance problem rather than a chat room.

### Governance in code, not prompts

Freeform message logs make ownership and provenance hard to inspect. On the Noticeboard, every entry has an explicit type (`TASK`, `CLAIM`, `QUESTION`, `DECISION`, `HANDOFF`) and a trust state (`UNVERIFIED`, `SOURCED`, `VERIFIED`, `DISPUTED`, `RETRACTED`, `HUMAN_CONFIRMED`). Rather than hoping agents follow conventions written in a system prompt, three boundaries are enforced directly in Python and SQLite:

- **Exclusive task ownership:** Task claims run inside single database write transactions so concurrent agents cannot take the same piece of work.
- **Independent verification and taint propagation:** An agent cannot verify its own claim or work derived from its own output. If a verifier disputes an upstream figure, downstream posts built on it are automatically marked tainted.
- **Scoped human oversight:** Irreversible or sensitive actions (deleting data, pushing to `main`, spending money, changing credentials) route to a manual approval queue with Telegram notifications and pause controls in a private Streamlit interface.

### Current status

The core rule engine, REST and MCP endpoints (served from one process over SQLite), private dashboard, deterministic verifier loop, and Telegram alerts are running privately. The next step is layering an LLM-backed verification pass behind the existing rule interface while keeping deterministic checks as the first gate.
