---
paths:
  - "tests/**"
  - "playwright.config.ts"
---

# Testing rules

- Tests run against the production build on port 3100 in installed Chrome. Run `npm run build` first.
- Page and project tests read `src/content/projects`, so new projects are covered automatically. Add new routes to `pages`.
- Fix the cause of an accessibility or overflow failure. Do not exclude the element.
- Stop only servers you started.
