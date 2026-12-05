---
title: "Portfolio"
stage: "live"
artefact: "arch"
plaque: "A 3D isometric studio shelf paired with a plain dossier."
underside: "Built with Astro, Three.js, and ui-kit on GitHub Pages. Procedural isometric sculptures mean adding a project takes one Markdown file."
plantedDate: "26 November 2026"
summary: "This site: an interactive 3D isometric studio shelf at the top and a plain dossier of my side projects, work, and thoughts below."
decisions:
  - "Kept project stages manually curated in Markdown frontmatter while automating only public GitHub repo metrics on a weekly schedule."
  - "Built the hero shelf from procedural Three.js isometric sculptures and ui-kit semantic tokens so adding a new project requires one Markdown file."
takeaways:
  - "A tactile isometric studio shelf fits ui-kit's obsidian and editorial serif aesthetic while keeping project stages immediately legible."
  - "Dropping glassmorphism, callout banners, and card shadows made the dossier much easier to read."
tools: ["Astro", "Three.js", "J-M-NG/ui-kit", "GitHub Actions"]
githubRepo: "J-M-NG/portfolio"
demoUrl: "https://j-m-ng.github.io/portfolio/"
relatedNote: null
---

I wanted somewhere simple to keep track of half-finished side projects alongside things I've actually shipped, rather than only posting polished case studies.

It's a static Astro site on GitHub Pages. I update project stages and notes by hand in Markdown, and a weekly GitHub Action pulls basic stats for the public repos.
