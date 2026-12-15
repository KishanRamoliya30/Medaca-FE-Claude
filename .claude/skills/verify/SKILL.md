---
name: verify
description: Quality and security gate for medaca_fe React/TypeScript changes. Checks code quality, React best practices, TypeScript, lint, tests, build/bundle size, i18n parity, security and dependency vulnerabilities. On failure it asks permission to fix, then fixes and re-verifies. Use before committing and after generating code or UI (Figma MCP or prompt).
---

# Verify

Mechanical checks run in one script. Claude only judges what tools cannot. Keep output short.

## 1. Run the gates (one call)

```sh
bash .claude/skills/verify/check.sh          # changed + untracked files vs HEAD (default)
bash .claude/skills/verify/check.sh --full   # whole project + coverage + npm audit
bash .claude/skills/verify/check.sh --fix    # apply prettier/eslint auto-fixes first (approval required)
```

Use `--full` when the user asks for it, when there is no commit yet, or when `package.json` changed. The script prints only `PASS`, `FAIL` (with the last 25 lines of output), `WARN` and `REVIEW` lines, then a `RESULT` line. Don't re-run individual tools unless a failure needs more detail.

| Gate         | Tool                                               | Covers                                                                                        |
| ------------ | -------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| format       | prettier                                           | style                                                                                         |
| lint         | eslint, max 0 warnings (incl. react-hooks)         | code quality, unused code, hook rules and deps                                                |
| types        | `tsc --noEmit` (strict)                            | TypeScript                                                                                    |
| tests        | `vitest --changed HEAD` (`--full`: all + coverage) | behavior                                                                                      |
| i18n-parity  | node                                               | en/ja key parity                                                                              |
| build + perf | `vite build`, warns on chunks > 500 KB             | build, bundle size                                                                            |
| audit        | `npm audit --omit=dev --audit-level=high`          | vulnerable dependencies (one line per package)                                                |
| static-scan  | grep over changed `src/` files                     | XSS, eval, secrets, storage, links, index keys, async effects, any, inline styles, a11y, text |

## 2. Review the diff only (judgment checks)

Read `git diff HEAD -- <changed src files>` (hunks only, not whole files). For untracked files, Read them. Check only:

- **Security:** confirm or dismiss each `REVIEW` hit. Also check unvalidated user input in URLs and API paths (must use `encodeURIComponent`), raw backend error messages shown in the UI (must be translated), auth tokens kept outside MSAL, permission checks bypassing `ProtectedRoute`/`hasPermission`, and new public routes missing `RequireAuth`. For audit hits, say whether the vulnerable code path is reachable in this browser SPA.
- **React best practices:** effects that should be derived state or event handlers, missing cleanup (listeners, timers, aborts), stale closures, missing or unstable `key`s, state that duplicates props or the query cache, objects/functions recreated in render and passed to memoized children, components over ~200 lines or mixing data fetching with presentation, client-side sort/paginate (must be server-side), `useQuery` without `keepPreviousData` on paged lists.
- **TypeScript (beyond `tsc`):** unsafe `as` casts or non-null `!` on external data, `any`/`unknown` leaking from API layers, loose `string` where a union or literal type exists, untyped API responses.
- **Project rules (.claude/CLAUDE.md):** reuse existing components (`MedacaDataTable`, `DoctorPagination`, `ExportDropdown`), tokens/theme instead of new CSS or inline styles, all visible text and aria-labels via `t()` in both locales, named exports, `@/` imports.
- **Tests:** changed behavior has a test in `tests/` mirroring `src/`, MSW handlers for new requests.
- **A11y/UI and performance:** labels on inputs and icon buttons, keyboard reachability, loading/empty/error states, images without `width`/`height` or `loading="lazy"` below the fold, heavy imports that should be lazy.

Don't re-check what a gate already passed (types, lint, formatting, unused code).

## 3. Report (compact)

```
Gates: format ✓ lint ✓ types ✓ tests ✓ i18n ✓ build ✓ perf ⚠ audit ✗ scan 3→1
| # | Sev | file:line | Issue | Fix | Auto |
|---|-----|-----------|-------|-----|------|
| 1 | High | src/x.tsx:42 | ... | ... | yes/no |
RESULT: PASS | PASS-WITH-WARNINGS | FAIL
```

Severity is Critical, High, Medium or Low. Any gate FAIL, or a confirmed Critical/High issue, means **FAIL**. `Auto` = fixable by `--fix` or `npm audit fix` without a judgment call. Omit empty sections. No preamble.

If RESULT is PASS with no findings, stop here.

## 4. Ask permission to fix

Never modify files before approval. After the report, call **AskUserQuestion** (one question, multiSelect off):

- **Fix all** (Recommended when there are blocking issues): every finding in the table
- **Fix blocking only**: gate FAILs and Critical/High findings
- **Choose items**: user names the `#` numbers in "Other"
- **Don't fix**: stop

Before asking, put anything risky in the question text: a major-version dependency bump, a change to `package.json`/the lockfile, or a fix that changes behavior or public APIs.

## 5. Fix, then re-verify (loop)

Apply only the approved items, smallest change first:

1. **Format/lint:** `bash .claude/skills/verify/check.sh --fix` handles most of them. Edit by hand only what remains.
2. **Audit:** `npm audit fix` (in-range). For out-of-range or major bumps, pin the exact fixed version in `package.json` (the project uses `save-exact`), then `npm install`. Never use `npm audit fix --force`.
3. **Types/tests/build/review findings:** minimal targeted edits that follow .claude/CLAUDE.md. Add or update tests for changed behavior. Never delete, skip or weaken tests or rules (`eslint-disable`, `@ts-ignore`, `any`, raised timeouts) to make a gate pass.

Then re-run `check.sh` with the same flags (add `--full` if dependencies changed) and re-review only the hunks you touched. Report the new `Gates:` line plus a one-line status per fixed `#` (fixed / still failing / not fixed and why).

- If everything passes: `RESULT: PASS`, done.
- If anything still fails: show what's left and ask again (step 4). Stop after **3 fix rounds** and explain what blocks a pass instead of looping.

## Rules

- No file changes without approval in step 4. An approval covers only the items chosen in that round.
- Don't touch files outside the approved fixes. Don't commit or push.
- Never print secret values. Cite `file:line` only.
- Report a heuristic hit as an issue only after confirming it in context.
