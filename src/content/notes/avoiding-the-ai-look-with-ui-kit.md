---
title: "Avoiding the generic AI look with one CSS file"
date: "12 November 2026"
tag: "UI kit"
projectSlug: "ui-kit"
---

AI-assisted prototyping has made it easy to produce working interfaces quickly, yet most outputs converge on the same visual clichés: soft purple-to-blue gradients, translucent floating cards, decorative shadows, and muted grey text that struggles in daylight. On small Python utilities in FastAPI or Streamlit, the alternative is usually unstyled browser defaults or introducing a React and Tailwind build pipeline that outweighs the application itself.

Visual restraint matters even on internal tools and weekend experiments. Calm typography, clear hierarchy, and dependable contrast make a tool easier to trust and scan, whereas generic template polish signals that layout choices were left on autopilot.

### Why prompts alone do not fix it

Asking a coding agent for a "clean, modern interface" rarely produces restraint because models default to patterns that look striking in isolated screenshots rather than interfaces that hold up in daily use. Repeatedly correcting card chrome, hover animations, and low-contrast dark modes across separate projects becomes tedious quickly.

The more durable fix is encoding visual taste into a shared constraint layer. Looking at the GOV.UK Design System reinforced why plain interfaces age so well: their clarity comes from disciplined spacing, high contrast, honest borders, and relying on native browser controls rather than custom interactive widgets.

### Encoding constraints in one stylesheet

I built `J-M-NG/ui-kit` as a single standalone CSS file with semantic colour tokens, light and dark modes, Newsreader headings paired with DM Sans body text, and an obsidian neutral palette with override hooks. Native HTML elements (`<details>`, `<dialog>`, `<dl>`) handle disclosures, modals, and summary lists with minimal JavaScript and no build step.

Two practices proved more valuable than picking fonts or colours:

- **Explicit layout rules in project instructions:** Writing concrete boundaries where coding agents read them (one edge treatment per surface, no backdrop blur on static cards, no gradient buttons, and pills reserved for status labels) prevents generated layouts from drifting back toward generic templates.
- **Automated accessibility and visual checks:** Dark mode contrast is easy to misjudge by eye. A Python script checks every foreground-and-background token pair across both themes against WCAG 2.2 AA thresholds on every change. Even with automated markup checks, inspecting real screenshots still matters: when injecting the stylesheet into Streamlit, `st.html()` silently discarded an entire style block because a CSS comment resembled an HTML tag, passing every markup assertion while rendering unstyled on screen.

A single stylesheet does not replace custom product design, and it is not meant to. What it does is set a calm, accessible floor across small tools in seconds, so attention stays on the underlying problem rather than repeating layout fixes.
