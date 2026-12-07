---
title: "Portfolio"
stage: "live"
artefact: "layers"
order: 6
plantedDate: "26 November 2026"
summary: "This site: a carved-obsidian 3D isometric vitrine and compact project index over a plain ui-kit dossier."
decisions:
  - "Unified the 3D showcase and project index into one section rather than repeating a card grid below the shelf, keeping the top of the page scannable."
  - "Kept project stages, trade-offs, and reflections curated manually in Markdown while automating only mechanical GitHub telemetry."
  - "Built sculptures procedurally in code-split Three.js with an automatic 2D SVG fallback for reduced motion, keeping performance and maintenance overhead low."
takeaways:
  - "Subtracting secondary interactions and duplicate sections improved the site's clarity more than any visual addition."
  - "Treating 3D elements as an extension of the same restrained material palette as the typography avoids the usual disconnect between hero graphics and body content."
  - "Keeping narrative content hand-curated while automating only factual metadata preserves honest framing for early-stage and private projects."
tools: ["Astro", "Three.js", "J-M-NG/ui-kit", "GitHub Actions"]
githubRepo: "J-M-NG/portfolio"
demoUrl: "https://j-m-ng.github.io/portfolio/"
relatedNote: null
---

Personal sites tend to lean either toward sparse CVs that hide work in progress or elaborate showcases that slow down reading. I wanted a single place where live tools and early prototypes sit side by side honestly, pairing a quiet visual focal point with the editorial clarity of `J-M-NG/ui-kit`.

### Converging by subtraction

The site moved through three visual directions before settling on its current form, mostly by removing elements that did not earn their space. An early pixel-art coral reef clashed with the typography of the rest of the page. A second iteration introduced procedural Three.js sculptures alongside a clickable desk lamp, an underside flip interaction, and a full project card grid underneath.

Reviewing the page as a first-time reader made the redundancy clear: the 3D shelf and card grid repeated the same information, while novelty controls hid useful context behind extra clicks. Merging the showcase with a compact six-row index directly below the canvas, unifying every piece in matte carved obsidian and smoked frosted glass, and using a subtle selection highlight gave the page one coherent visual language.

### Low-maintenance architecture

The site runs as static Astro on GitHub Pages with no React runtime. Three.js is code-split away from the main page payload, and visitors with reduced-motion preferences automatically receive static 2D isometric SVGs. Adding a project requires one Markdown file, while a weekly GitHub Action refreshes public repository metrics without touching curated write-ups or project stages.
