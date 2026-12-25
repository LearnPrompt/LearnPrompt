---
name: verify
description: "Check changes to LearnPrompt end-to-end by running a full Docusaurus production build (which validates MDX syntax, JSX components, frontmatter, and internal links) and checking trilingual/bilingual route integrity. Use before shipping any content or code change."
user-invocable: true
---

Run everything from the repository root:
1. Full build & link gate: `npm run build` (must exit 0; Docusaurus hard-fails on broken internal links or malformed MDX/JSX).
2. Break-test edited MDX/UI pages: verify frontmatter fields, code block fences, image asset paths, and mobile + desktop rendering on `npm run serve` if layout/theme components changed.
3. Report the exact command run and build result. If `npm run build` fails or warns on broken links, fix all reported paths before claiming done.
