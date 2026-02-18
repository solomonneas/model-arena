# CLAUDE.md

## Project
- **Name:** Model Arena
- **Stack:** React 18, TypeScript, Vite, D3.js, React Router
- **Root:** This directory
- **Deploy:** Caddy static (serves dist/)

## Architecture
- Frontend only (SPA): `src/` (React 18 + TypeScript + Vite)
- D3.js for data visualization and benchmark charts
- Entry: `src/main.tsx`

## Build & Test
```bash
npm install
npm run dev          # Dev server
npm run build        # Build to dist/
```

## Key Files
- `src/App.tsx` - Router and main layout
- `src/` - All source (pages, components, data)

## Gotchas
- **D3.js** for charts (not Recharts or Chart.js like other projects).
- **Static data.** Benchmark results are in TypeScript data files, not fetched from an API.

## Style Guide
- Dark theme
- D3.js visualizations
- No em dashes. Ever.

## Git Rules
- Conventional commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`
- Never add Co-Authored-By lines or mention AI in commits
- No em dashes in commit messages

---

## OpenClaw Sync Protocol

An AI assistant (clawdbot) runs in OpenClaw and manages this workspace. It reads memory files on every session start. Follow this protocol so it stays in the loop about your changes.

### After completing a task, append to:
`~/.openclaw/workspace/memory/YYYY-MM-DD.md`

Use today's date. Create the file if it doesn't exist.

### Format:
```markdown
## Claude Code Session - [HH:MM AM/PM EST]
**Project:** Model Arena
**Branch:** [branch name]

### What changed
- [Bullet list of features/fixes/refactors]
- [Files added/modified/deleted]

### Decisions made
- [Any architectural choices, tradeoffs, library picks]

### Issues / TODO
- [Anything incomplete, broken, or needing follow-up]

### Git
- [Commit hashes or "pushed to main" / "on branch X"]
```

### Rules:
1. Always write the summary. Even for small changes.
2. Be specific about files.
3. Note decisions and why.
4. Don't edit MEMORY.md (clawdbot's long-term memory).
5. Don't edit other memory/ files. Only append to today's date file.
6. Commit and push your work.
