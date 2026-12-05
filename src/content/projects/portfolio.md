---
title: "Portfolio"
stage: "live"
artefact: "layers"
order: 6
plaque: "Carved obsidian and smoked glass over plain semantic HTML."
underside: "Built with Astro, Three.js, and ui-kit on GitHub Pages. Procedural isometric sculptures mean adding a project takes one Markdown file."
plantedDate: "26 November 2026"
summary: "This site: a carved-obsidian 3D isometric vitrine at the top and a plain ui-kit dossier of my projects, work, and notes below."
decisions:
  - "Kept project stages manually curated in Markdown frontmatter while automating only public GitHub repo metrics on a weekly schedule."
  - "Built the hero shelf from procedural Three.js isometric sculptures and ui-kit semantic tokens so adding a new project requires one Markdown file."
takeaways:
  - "Stripping out toolbar chrome and sticking to monochrome obsidian and frosted planes fits ui-kit far better than the pixel-art scene I started with."
  - "Dropping glassmorphism, callout banners, and card shadows made the dossier much easier to read."
tools: ["Astro", "Three.js", "J-M-NG/ui-kit", "GitHub Actions"]
githubRepo: "J-M-NG/portfolio"
demoUrl: "https://j-m-ng.github.io/portfolio/"
relatedNote: null
---

I wanted somewhere simple to keep track of half-finished side projects alongside things I've actually shipped, rather than only posting polished case studies.

It's a static Astro site on GitHub Pages. I update project stages and notes by hand in Markdown, and a weekly GitHub Action pulls basic stats for the public repos.
