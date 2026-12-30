# Portfolio of Soud Al Raihan

Static Next.js site: App Router, strict TypeScript, Tailwind CSS 4. There is no database or login. All text lives in `src/content/`; components only present it.

@AGENTS.md

## Commands

```bash
npm run dev          # http://localhost:3000
npm run typecheck
npm run lint
npm run format
npm run build
npm run test:e2e     # needs a fresh build and Google Chrome
```

Before calling a change done, run format, typecheck, lint, build and the browser tests. Report what actually ran.

## Rules that always apply

- Never invent facts about Soud: no made-up metrics, dates, employers, technologies, certifications or results. Ask, or leave the field out. The page hides empty fields.
- Sources of truth are `reference/resume.html` (the current CV, built with `npm run resume`) and what Soud says. `reference/resume.pdf` is the original and is out of date. Facts about a client or system need a public source.
- Say what Soud did separately from what the team or client did.
- Never publish credentials, internal addresses, customer data or a phone number. The downloadable CV is the one exception for the phone number.
- Commit, push or deploy only when asked.

## Where to look

| Task                           | Read                                         |
| ------------------------------ | -------------------------------------------- |
| Open tasks and missing content | [docs/TASKS.md](docs/TASKS.md)               |
| How the code fits together     | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| Why something is the way it is | [docs/DECISIONS.md](docs/DECISIONS.md)       |
| Editing content, with examples | [CONTENT_GUIDE.md](CONTENT_GUIDE.md)         |
| Setup and deployment           | [README.md](README.md)                       |
| Search engines and metadata    | [docs/SEO.md](docs/SEO.md)                   |
| Original specification         | `PORTFOLIO_REQUIREMENTS.md`                  |

`.claude/rules/` holds rules that load only when you work on matching files: content, UI and tests.

When you finish a task, update `docs/TASKS.md`. Record a decision in `docs/DECISIONS.md` if a later session would otherwise undo it.
