---
title: "Project Reef"
stage: "reef"
species: "staghorn"
spriteVariant: "default"
posX: 54
posY: 77
plantedDate: "26 November 2026"
summary: "This site: a pixel-art coral reef at the top and a plain dossier of my side projects, work, and learnings below."
decisions:
  - "Kept growth stages manually curated in Markdown frontmatter while automating only public GitHub repo metrics on a weekly schedule."
  - "Centred the coral reef as an interactive hero stage with hover preview cards and dedicated case study pages instead of a split-screen sidebar."
takeaways:
  - "A coral reef suited ui-kit's blues better than the forest theme I started with."
  - "Dropping glassmorphism, callout banners, and card shadows made the right side much easier to read."
tools: ["Astro", "J-M-NG/ui-kit", "Pixel art", "GitHub Actions"]
githubRepo: "J-M-NG/portfolio"
demoUrl: "https://j-m-ng.github.io/portfolio/"
relatedNote: "why-a-coral-reef"
---

I wanted somewhere simple to keep track of half-finished side projects alongside things I've actually shipped, rather than only posting polished case studies.

It's a static Astro site on GitHub Pages. I update project stages and notes by hand in Markdown, and a weekly GitHub Action pulls basic stats for the public repos.
