---
name: medaca-ui-tokens
description: Enforce Medaca frontend UI, MUI 9, design token, global CSS, and EN/JA i18n conventions. Use whenever creating or editing React components, pages, styles, or translations in medaca_fe.
---

# Medaca Frontend UI, Styling & i18n Conventions

When building or modifying UI in `medaca_fe`:

## Styling Rules (`AGENTS.md`)

- Inspect `src/styles/tokens.ts`, `src/styles/theme.ts`, `src/styles/global.css`, and `src/components/` before adding UI.
- Reuse existing shared components (`Button`, `ExportDropdown`, `MedacaDataTable`, etc.) and MUI 9 theme tokens.
- **Never** add inline `style={{ ... }}` attributes or component-level `.css` / `.module.css` files. Put shared classes in `src/styles/global.css` or style via existing theme/tokens.

## Bilingual i18n Rules (`AGENTS.md`)

- Every visible label, heading, button, tooltip, validation message, error message, and table header must use `useTranslation()` (`t('...')`).
- Update **both** `src/i18n/locales/en/common.json` and `src/i18n/locales/ja/common.json` with identical key paths in every edit.
- Map backend error codes (`{ error: { code } }`) to translated user-facing messages.
- **Never** add a language selector UI unless the user explicitly asks for one.

## TypeScript & Data Fetching

- Strict TypeScript: no `any`, no non-null assertions without guards.
- Use TanStack Query v5 (`@tanstack/react-query`) and `src/api/client.ts` for server state.
