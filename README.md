# Portfolio

Personal portfolio website hosted on GitHub Pages at [j-m-ng.github.io/portfolio](https://j-m-ng.github.io/portfolio/).

Portfolio pairs an interactive 3D isometric studio shelf at the top with a plain dossier built on [J-M-NG/ui-kit](https://github.com/J-M-NG/ui-kit) below. Each sculpture represents a software project or experiment moving through four stages (`idea`, `prototype`, `mvp`, `live`), alongside key trade-offs, lessons, and thoughts.

## Features

- **Interactive studio shelf and dossier:** Inspecting a project sculpture highlights its plaque and maker's mark; selecting it opens the full case study.
- **Day and night themes:** Supports light and dark themes (`data-theme="light" | "dark"`), paired with native `J-M-NG/ui-kit` semantic tokens and synced across the 3D scene and Mermaid diagrams.
- **Stages and filters:** Filter projects by stage (`idea`, `prototype`, `mvp`, `live`) on the shelf and in the project index.
- **Hybrid GitHub metadata sync:** Project stages and stories are curated manually in Markdown frontmatter; `scripts/sync-github.mjs` runs in GitHub Actions on push and on a weekly schedule to refresh public repository metadata while skipping private or early-stage projects gracefully.
- **Accessible by default:** Built with semantic HTML, WCAG 2.2 AA contrast, keyboard navigation, and `prefers-reduced-motion` support.

## Stack

- **Framework:** Astro 5 (static output)
- **3D scene:** Three.js procedural isometric sculptures (`src/lib/vitrine-sculptures.ts`, `src/lib/vitrine-scene.ts`)
- **Styling:** `J-M-NG/ui-kit` (`src/styles/ui-kit.css`) plus studio shelf and dossier layout styles (`src/styles/shelf.css`)
- **Deployment:** GitHub Actions (`.github/workflows/deploy.yml`) to GitHub Pages

## Adding content

- **Projects:** Add a Markdown file in `src/content/projects/` (validated by `src/content.config.ts`).
- **Thoughts:** Add a Markdown file in `src/content/notes/` and optionally link it to a project via `projectSlug`.
- **Profile and experience:** Edit `src/data/profile.json` and `src/data/experience.json`.

## Local development

```bash
npm install
npm run sync   # optional: refresh src/data/github-meta.json
npm run dev    # start local Astro dev server
npm run build  # build static site into dist/
npm run preview
```
