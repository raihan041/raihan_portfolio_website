---
paths:
  - "src/content/**"
  - "public/images/**"
---

# Content rules

- Types are in `src/types/content.ts`. Add a field there before using it.
- Write in first person, in plain British English. Keep sentences short.
- `overview` explains the system to someone who has never heard of it. `contributions` says what Soud did, and must be backed by the resume or by Soud.
- `systemFacts` is for figures the owner publishes about the whole system. Always give the source. Put results Soud can prove in `outcomes`.
- `businessProblem` may explain the domain in general terms. Do not present a guess as project history.
- Architecture designs are `illustrative` or `proposed` unless Soud confirms the real system.
- Screenshots come from public pages or from Soud. Caption what the image shows, and say so when it is not the software Soud worked on. Check for personal data first.
- Do not work around bot protection or logins to get an image. Ask Soud for one.
- Drafts use `visibility: "draft"`, or `draft: true` in MDX.
