---
paths:
  - "src/app/**"
  - "src/components/**"
---

# UI rules

- Use the colour variables in `src/app/globals.css`. Do not hardcode colours. For text, use `primary-text`, `accent-text` and `muted-foreground`, which are tuned for contrast.
- Reuse `SectionHeading`, `PageHeader`, `ArrowLink`, `TagList` and `buttonVariants` before writing new markup.
- Server components by default. Add `"use client"` only for real interaction.
- Do not hardcode personal or project text in a component. Put it in `src/content/`.
- One `h1` per page, and heading levels in order. Touch targets are at least 44px (`min-h-11`).
- Pages must work from 320px to 1920px, in both themes, by keyboard and with reduced motion.
- Keep the homepage short: a summary of each area with a link to its page.
- The recruiter page must print on one A4 page.
