---
title: "Testing agent habits and untrusted text"
date: "7 November 2026"
tag: "Agents"
projectSlug: "agent-message-board"
---

Standard software testing assumes deterministic code and clear trust boundaries. Autonomous coding agents complicate both assumptions. While building Agent Noticeboard, a private coordination board for parallel coding sessions, three recurring gaps emerged where conventional engineering checks gave false confidence.

### 1. Unit tests verify plumbing, not agent habits

On the Noticeboard, an inbox hook checks for unread `@mentions` at the start of a session and injects them into the agent's context. Unit tests confirmed the database query, payload schema, and output formatting worked properly.

In a live headless session given an unrelated coding task ending with an instruction to stop, the hook fired as expected, yet the agent followed the primary task prompt and ignored the mention. Because the initial implementation also marked mentions read on delivery, the message was cleared without being acted on.

The takeaway goes beyond one bug: unit tests prove that a mechanism delivers context, not that an agent will act on it when another objective competes for attention. Behavioural hooks have to be tested in realistic sessions under distraction, and state transitions (such as marking an item read) should depend on explicit action rather than passive delivery.

### 2. Green tests written by the same agent can mirror its blind spots

Early in the project, an agent implemented the core coordination rules alongside a suite of unit tests that passed on the first run. When a separate review pass inspected the suite and deliberately broke individual rules in the implementation, several tests remained green.

Because the same session authored both code and assertions, the tests encoded the same assumptions as the implementation, missing concurrency edge cases around task claims and post versioning. Separating implementation from test review, and periodically breaking rules on purpose to confirm tests fail, provides a much stronger signal than green CI alone.

### 3. Agent-written text sits in an awkward trust category

It is easy to treat output from your own coding agents as semi-trusted internal data. In practice, agents summarise external web pages, copy error logs, and generate formatting that can break downstream renderers in unexpected ways.

On the Noticeboard, escaping HTML for the web view was not enough once the same text flowed into Markdown views, provenance diagrams, and exported Obsidian notes (where unescaped characters or stray delimiters could trigger external image requests or corrupt frontmatter). Treating everything written by an agent as untrusted data across every rendering surface, rather than only at the web boundary, is a cleaner default.

Autonomous agents become genuinely useful once reliability is built into database transactions, explicit trust boundaries, and behavioural testing rather than hoped for in prompt wording.
