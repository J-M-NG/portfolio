---
title: "My AI and dev stack, and the workflows that stuck"
date: "5 December 2026"
tag: "AI workflows"
projectSlug: "portfolio"
---

Most of my early AI experiments stalled for the same reason: everything lived in disposable chat threads. Every time I started a new session, I had to re-explain the context, re-paste the same instructions, and hope the model did not drift.

Over the past few months I settled into a setup that splits tools by job and keeps all durable context in plain Markdown. None of it is particularly exotic, and it will keep changing, but it is the first version that saves time instead of creating more admin.

### Architecture: two Markdown vaults and lazy loading

The core decision was splitting knowledge into **two separate Obsidian vaults** rather than dumping personal notes, admin, and code context into one folder:

- **Personal Second Brain (Google Drive, mirrored locally to Obsidian):** daily notes, reading links, personal reflections, and life admin.
- **Coding Vault (private GitHub repo, started as the standalone Obsidian Agent Hub experiment):** one folder per software project containing a short `README.md`, an append-only `log.md`, decision notes, and one shared `lessons-learned.md`.

I prefer plain Markdown files over Word or OneNote for one simple reason: they are faster to write in, cleaner to read, and far easier for an LLM to read from and write into directly without vendor lock-in.

Equally important is lazy loading context on startup. Passing an entire vault into every session wastes context and dilutes attention. Coding sessions read only two items first (`README.md` and the top 35 lines of `log.md`), opening `decisions.md`, `tasks.md`, or `lessons-learned.md` only when the task calls for them.

```mermaid
flowchart TB
    subgraph AI["AI tools"]
        Instinct("Instinct AI<br/>Daily personal")
        Claude("Claude & ChatGPT<br/>Weekly cleanup + ad-hoc")
        Antigravity("Antigravity<br/>Primary coding")
        Plane("Plane Cloud<br/>Coding PM")
    end

    subgraph Hubs["Two Obsidian knowledge hubs"]
        Personal("Personal Second Brain<br/>Google Drive mirror")
        Coding("Coding Vault & Repos<br/>GitHub")
    end

    subgraph Workspace["Workspace, hosting & infra"]
        GWorkspace("Google Workspace<br/>Tasks, Calendar, Gmail")
        Infra("Vercel, Supabase, Tailscale<br/>Hosting, DB & APIs")
    end

    Instinct -.->|"crosswalk.to"| Claude
    Instinct --> Personal
    Claude -.-> Personal
    Antigravity --> Coding
    Plane -.-> Coding

    Personal -->|"daily sync"| GWorkspace
    Coding -.->|"deploys to"| Infra
```

### How I split the tools

Each tool handles a narrow scope, with clear boundaries where it still falls short:

- **Instinct AI:** My main daily interface for non-coding admin, wired to Google Tasks, Calendar, Gmail, and my personal vault. Helpful for quick mobile capture, dropping coding tasks into Plane, and handing heavier reasoning prompts to Claude or ChatGPT via `crosswalk.to`, though it remains best suited to lightweight triage rather than multi-step technical work.
- **Antigravity:** My primary environment for building weekend projects in cloud sandboxes and keeping vault hygiene tight. Strong on multi-file implementation and live browser checks, though without firm guardrails it tends to over-engineer simple flows or add unrequested visual polish.
- **Claude and ChatGPT:** Kept light for quick sparring, critical review, and a scheduled weekly cleanup pass on the personal vault. Fast for stress-testing an argument, though anything worth keeping has to leave the chat window immediately or it gets buried in thread history.
- **Plane Cloud:** Lightweight issue tracking for coding work so tasks stay shared across tools rather than trapped in whichever chat app I happened to be using. Useful as a central backlog, provided tickets stay lean rather than creating ticket-management admin.
- **Vercel, Supabase, and Tailscale:** Low-friction defaults whenever a project outgrows static GitHub Pages and needs serverless routes, Postgres with `pgvector`, or private networking. Practical to spin up quickly, though splitting components across providers adds modest upkeep.

### Four workflows that have held up

Specific tools change every quarter; habits last longer. Four have held up in practice:

1. **Make the model interview you before it starts.** For anything complex, I stop trying to write the perfect prompt on the first go. I write a rough brief, then add: *"Before you run this, ask me any clarifying questions that would help you produce a better output. Do not start until I have answered."* It works much like briefing an analyst: five minutes answering six pointed questions upfront (scope, definitions, time period, source hierarchy) saves thirty minutes of rework at the end.
2. **Treat AI research like a fast junior analyst.** Web-enabled models accelerate secondary research provided outputs are verified strictly: brief with full context rather than a one-line question, demand a primary source for every figure, check the original page, explicitly request the contrarian view, and never treat "not found" as proof without a quick manual check. Save durable findings straight to Markdown.
3. **Turn repeated chats into versioned skills.** Whenever I catch myself retyping the same instructions, I package the workflow right after a session that produced a strong output. Asking the model to distil what worked and what failed into structured Markdown (separating context, inputs, and output format) gives a version-controlled v1 skill to tighten over two or three real runs.
4. **Keep clear boundaries for proofreading and Excel.** For quick copy edits, one standing rule handles everything: any message starting with `"This: "` means rewrite the text to be concise, clear, professional, and grammatically correct. For Excel, I use AI to check whether a function exists, explain or write VBA, debug a broken formula, or untangle nested logic (usually a sign it belongs in helper columns anyway), and I never paste in a formula I cannot read back myself.

### The maintenance trade-off

The main tension in a multi-tool setup is maintenance overhead. Splitting personal and coding vaults stopped context pollution, lazy-loading kept sessions focused, and Plane kept tasks out of chat logs, yet every extra integration has to earn its keep. My rule of thumb remains simple: if a tool needs more babysitting than the time it saves on a Sunday afternoon, it gets cut.
