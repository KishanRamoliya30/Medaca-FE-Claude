---
description: Review current git diff against .claude/CLAUDE.md and VERIFICATION.md
allowed-tools: Bash(git status*), Bash(git diff*), Read, Grep, Glob
---

Inspect `git status` and `git diff` in `medaca_fe` and audit every change against `.claude/CLAUDE.md` and `VERIFICATION.md`:

1. App Isolation: No files outside `medaca_fe`, no unrelated edits.
2. TypeScript: Strict typing, no unnecessary `any`.
3. i18n: All visible UI text uses `react-i18next` keys present in both `src/i18n/locales/en/common.json` and `src/i18n/locales/ja/common.json`; no unrequested language selector.
4. Styling: Uses `src/styles/global.css`, `src/styles/tokens.ts`, and `src/styles/theme.ts`—no inline `style={{...}}` or component CSS files.
5. Auth/Security: No secrets in `VITE_*` vars, no logged tokens, no demo role switcher, proper `RequireAuth`/`ProtectedRoute` wiring.
6. Tests: Modified or new behavior has Vitest + Testing Library / MSW coverage in `tests/` following `TESTING.md`.

Output findings grouped by **Critical**, **Warning**, and **Pass**, citing `file:line`.
