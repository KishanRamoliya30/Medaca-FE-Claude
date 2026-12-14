---
description: Run npm run verify (format, lint, type-check, test, build) and fix any failures
allowed-tools: Bash(npm run *), Bash(npx vitest *), Read, Edit, Write, Grep, Glob
---

Run `npm run verify` in `medaca_fe`.

If any step fails (`format:check`, `lint`, `type-check`, `test`, or `build`):

1. Diagnose the exact root cause without relaxing TypeScript strictness, ESLint rules, or test assertions.
2. Fix the issue (if formatting fails, you may run `npm run format`).
3. Re-run `npm run verify` until all checks pass completely.
4. Report the exact results concisely.
