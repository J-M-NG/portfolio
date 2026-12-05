---
title: "Project Reef"
stage: "reef"
artefact: "arch"
plaque: "Started as a coral reef, graduated to an isometric studio shelf."
underside: "Built with Astro and ui-kit on GitHub Pages. Switched from 27 coral sprites to pure SVG isometric sculptures so adding a project takes one Markdown file."
species: "staghorn"
spriteVariant: "default"
posX: 56
posY: 92
plantedDate: "26 November 2026"
summary: "This site: an interactive isometric studio shelf at the top and a plain dossier of my side projects, work, and thoughts below."
decisions:
  - "Kept project stages manually curated in Markdown frontmatter while automating only public GitHub repo metrics on a weekly schedule."
  - "Built the hero shelf from shaded isometric SVGs and ui-kit semantic tokens so adding a new project requires one Markdown file instead of multi-stage sprites."
takeaways:
  - "An isometric shelf fits ui-kit's obsidian and editorial serif aesthetic far better than the coral reef I started with."
  - "Dropping glassmorphism, callout banners, and card shadows made the dossier much easier to read."
tools: ["Astro", "J-M-NG/ui-kit", "SVG", "GitHub Actions"]
githubRepo: "J-M-NG/portfolio"
demoUrl: "https://j-m-ng.github.io/portfolio/"
relatedNote: "why-a-coral-reef"
---

I wanted somewhere simple to keep track of half-finished side projects alongside things I've actually shipped, rather than only posting polished case studies.

It's a static Astro site on GitHub Pages. I update project stages and notes by hand in Markdown, and a weekly GitHub Action pulls basic stats for the public repos.
