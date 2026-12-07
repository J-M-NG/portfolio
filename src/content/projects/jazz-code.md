---
title: "Jazz Code"
stage: "live"
artefact: "prism"
order: 3
plantedDate: "1 December 2026"
summary: "An interactive system design field manual written in plain English for non-coders building software with AI."
decisions:
  - "Anchored all 40 chapters to one concrete running application (SparkNote) rather than abstract definitions, making architectural trade-offs easier to transfer to real projects."
  - "Kept the site 100% static with local browser storage and JSON export instead of adding user accounts and a backend, keeping it closer to a book than a SaaS product."
  - "Separated plain-English mental models from raw SQL, headers, and config syntax via collapsible disclosures so non-coders build intuition before diving into implementation detail."
takeaways:
  - "As AI lowers the cost of writing syntax, system mental models and the ability to ask the right diagnostic question become the main leverage point for non-technical builders."
  - "Pairing every conceptual explanation with a concrete symptom and a usable agent prompt turns passive reading into something immediately applicable."
  - "Designing an educational tool around comprehension rather than engagement metrics leads to calmer, more honest product decisions."
tools: ["TypeScript", "React", "Vite", "J-M-NG/ui-kit"]
githubRepo: "J-M-NG/jazz-code"
demoUrl: "https://j-m-ng.github.io/jazz-code/"
relatedNote: null
---

AI coding tools have largely removed the syntax barrier for non-engineers. Founders, product managers, and consultants can now spin up working software quickly, which shifts the real bottleneck to system judgment: understanding why authentication fails, where state lives, why a page slows down, or what trade-offs sit behind a database choice.

Most material on software architecture is written for engineers preparing for technical interviews. Jazz Code is an attempt to bridge that gap: a plain-English field manual focused on the mental models non-coders need to reason about real systems and direct coding agents effectively.

### Teaching through one system, not abstract definitions

Rather than presenting isolated computer science concepts, the manual is structured into 7 parts and 40 chapters around one running example application (`SparkNote`), alongside interactive schematics, daily trade-off questions, and an inline glossary. Each chapter starts with a common intuition that breaks down in practice, walks through how the mechanism actually behaves, shows what the failure looks like to a user, and ends with a prompt you can hand to a coding agent.

Raw SQL, HTTP headers, and configuration details are kept in collapsible sections so the main prose stays accessible without hiding how things work under the hood.

### Designed as a reference, not an engagement funnel

Early on, I removed lightweight gamification (XP points and rank tiers) in favour of simple reading states and a spaced-repetition review queue, aligning the product with a reference book rather than a streak app. Everything runs as a static site using browser storage and JSON export, with no accounts, no tracking, and zero hosting cost.

All 40 chapters are live on GitHub Pages. The next step is testing it with non-technical colleagues to see which mental models clarify real decisions and which still rely too heavily on implicit engineering context.
