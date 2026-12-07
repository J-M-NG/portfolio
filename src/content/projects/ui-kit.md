---
title: "UI Kit"
stage: "live"
artefact: "monoliths"
order: 1
plantedDate: "11 November 2026"
summary: "One standalone CSS file so small Python and static tools stay readable and accessible without pulling in React or a build step."
decisions:
  - "Kept ui-kit as a single copied CSS file rather than an npm package or Tailwind pipeline, prioritising zero-build durability on small Python and static tools over centralised updates."
  - "Styled native semantic HTML elements (<details>, <dialog>, <dl>) instead of building custom JavaScript widgets so interfaces degrade cleanly and stay easy to maintain."
  - "Adopted an obsidian neutral base with documented override hooks so separate projects share readability standards without looking identical."
takeaways:
  - "Encoding design taste into shared tokens and explicit constraints produces far more consistent results with AI coding tools than repeatedly prompting for visual polish."
  - "Automating contrast verification across light and dark themes removes subjective guesswork on the edge cases where dark modes usually fail."
  - "Borrowing structural restraint from public-sector design systems ages better than chasing contemporary SaaS styling."
tools: ["Vanilla CSS", "Vanilla JS", "Streamlit"]
githubRepo: "J-M-NG/ui-kit"
demoUrl: "https://j-m-ng.github.io/ui-kit/"
relatedNote: "avoiding-the-ai-look-with-ui-kit"
---

Small internal tools and prototypes in FastAPI, Streamlit, or plain HTML usually sit in an awkward middle ground. Default browser styles look unfinished, yet introducing React and a frontend build pipeline is disproportionate for a few hundred lines of Python. Asking a coding agent to style them from scratch tends to produce a familiar template of gradients, blurred cards, and low-contrast dark modes.

I built `J-M-NG/ui-kit` as a single standalone stylesheet to raise the baseline quality of small tools without adding framework overhead.

### Encoding taste as constraints

The design draws on the discipline of the GOV.UK Design System without its branding: clear typographic hierarchy, generous spacing, hairline borders, and high contrast. Rather than shipping custom JavaScript components, it styles native HTML elements (`<details>`, `<dialog>`, `<dl>`) so common patterns work reliably with minimal scripting.

The more useful shift was treating styling as a set of explicit constraints rather than something to prompt for repeatedly. Semantic colour tokens, paired serif and sans typography (Newsreader and DM Sans), an obsidian neutral base with override hooks, and clear rules around spacing and elevation sit in one file that both humans and coding agents reference directly.

### Durability over centralisation

Projects copy a tagged version of the CSS file intentionally rather than subscribing to a live package registry. That trades automatic upstream updates for predictability: an older weekend tool will never break silently when a newer project changes a token. Automated WCAG 2.2 AA contrast checks across light and dark themes run on every change so accessibility does not drift over time.

`v1.0.0` is live and MIT-licensed, used across this portfolio, Drift, and internal Streamlit dashboards.
