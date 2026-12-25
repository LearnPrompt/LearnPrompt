---
name: verify
description: "Check changes to LearnPrompt (Astro Starlight) end-to-end by running the production build and all four CI route/i18n/SEO gates inside starlight/, plus previewing changed pages. Run before shipping any content or code change."
user-invocable: true
---

Run everything from `starlight/` inside the repository checkout:
1. Production build & 4 CI gates:
   `npm run build && npm run check:i18n && npm run check:legacy-redirects && npm run check:legacy-topic-seo && npm run check:seo`
2. Break-test edited MDX/UI pages on `npm run preview`: verify bilingual routes (Chinese at root `/` and English under `/en/`), code block copyability, image paths, mobile (`390x844`) + desktop layouts, and dark/light themes with zero console errors.
3. Report the exact commands run and outputs. If any build or check script fails, fix all reported errors before claiming done.
