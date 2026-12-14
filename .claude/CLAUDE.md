# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project rules (from AGENTS.md — follow strictly)

- This is the independent **frontend** of Medaca (React 19 + Vite + strict TypeScript + MUI). The backend is a separate app in a sibling directory. Work only inside this directory; never create or modify files at the Medaca root.
- **Ask for the reference letter before implementing any domain-specific API or screen.**
- All visible UI text (labels, errors, aria-labels) goes in **both** `src/i18n/locales/en/common.json` and `src/i18n/locales/ja/common.json`. Translation key parity is tested. Do not add a language selector unless explicitly asked.
- Styling: use the global CSS (`src/styles/global.css` custom properties) and existing design tokens (`src/styles/tokens.ts`, MUI theme in `src/styles/theme.ts`). Do not add new inline styles or component-specific CSS files.
- No unnecessary `any`. Reuse existing components/hooks/services/utils.
- Snowflake access exists only in the backend. `VITE_*` variables are public in the browser bundle, so never put secrets there.
- Add or update tests for changed behavior, and run `npm run verify` before finishing.

## Commands

Node `>=24.15.0 <25` (see `.nvmrc`). Run everything from this directory.

```sh
npm ci
npm run dev            # Vite dev server on :5173 (needs backend at VITE_API_BASE_URL, default http://localhost:3000/api/v1)
npm run verify         # format:check → lint → type-check → test → build (required before completion)
npm run format         # prettier --write
npm run lint
npm run type-check
npm test               # vitest run
npm run test:watch
npm run test:coverage
npx vitest run tests/pages/DoctorSearchPage.test.tsx      # single file
npx vitest run -t "partial test name"                     # single test by name
```

Copy `.env.example` to `.env` for `VITE_API_BASE_URL`, `VITE_DEFAULT_LANGUAGE`, and the MSAL settings (`VITE_MSAL_CLIENT_ID`, `VITE_MSAL_TENANT_ID`, `VITE_ENTRA_API_SCOPE`). See `SSO-RBAC.md` for Entra setup.

## Architecture

**Startup.** `src/main.tsx` first checks whether the URL is an MSAL auth callback (`features/auth/callback.ts`) and handles it before React or MSAL load. Otherwise it lazy-imports `bootstrap.tsx`, which initializes i18n and MSAL and then mounts `App.tsx`. The provider order is I18next → MUI Theme → React Query → MsalProvider → `AuthProvider` → BrowserRouter → `AppRoutes`.

**Auth and RBAC.** Login is Microsoft Entra SSO through MSAL (`config/msal.ts`; `isSSOConfigured` is false for missing values or a multi-tenant authority like `common`). The **backend is the permission authority**:

- The `apiClient` request interceptor (`src/api/client.ts`) silently acquires an access token for every request and attaches it as a Bearer token. The one exception is `/auth/logout`.
- 401 responses, `ROLE_ASSIGNMENT_REQUIRED`, `INSUFFICIENT_SCOPE`, and interaction-required MSAL errors dispatch the `AUTH_SESSION_INVALID` window event. `AuthContext` listens for it.
- `AuthContext` (`features/auth/AuthContext.tsx`) loads the user and permissions from `GET /auth/me`, validates the role against `ROLE_PERMISSIONS` (`types/auth.ts`), and exposes `hasPermission`, `canView`, and `canExport`.
- Permissions follow the `<module>:view|export` pattern, with modules `doctors`, `facilities`, and `biological_data`.
- Routes in `routes/AppRoutes.tsx` wrap pages in `RequireAuth` (redirects anonymous users to `/login`) and `ProtectedRoute permission="..."` (renders a denial panel). Path constants and detail-path builders are in `routes/paths.ts`.

**Feature modules.** There are three domains: Ultimarc doctors, Ultimarc facilities, and biological data. Each one is split across the same layers:

- `src/types/<domain>.ts`: filter and response types.
- `src/api/<domain>.ts`: functions on `apiClient`. They strip empty filter values, `encodeURIComponent` path IDs, and run export endpoints that return a `Blob` for CSV/XLSX, taking selected codes and `lang`.
- `src/features/<domain>/`: the filter form and table components.
- `src/pages/<Domain>SearchPage.tsx` / `<Domain>DetailPage.tsx`: these own the filter, page, and selection state and call `useQuery` with `keepPreviousData`. Exports go through `ExportDropdown`, then `utils/file.ts` triggers the download.

When the form is submitted, it resets to page 1 and keeps the filters and page size. Pagination and sorting happen on the server, never locally. Active tables use `components/table/MedacaDataTable.tsx` and `features/doctors/DoctorPagination.tsx`. The legacy `DataTable`, `Pagination`, `forms/Input`, `forms/Select`, `Modal`, and `features/examples/` are unused.

**API envelope.** Success responses look like `{ data, meta?: { page, pageSize, totalItems, totalPages }, requestId }`. Errors look like `{ error: { code, message }, requestId }`. Show translated client messages, never raw backend messages.

**i18n.** `src/i18n/index.ts` uses a single `translation` namespace. The language comes from localStorage (`medaca_language`) and falls back to `VITE_DEFAULT_LANGUAGE`, then `en`. Components use `useTranslation()`.

**Imports.** `@/` is an alias for `src/`. Use named exports.

## Testing

Tests live in `tests/`, mirroring `src/` (only `tests/**/*.test.{ts,tsx}` run). The test stack is Vitest + jsdom + React Testing Library + MSW. See `TESTING.md` for the full rationale and the coverage-exclusion list. If you change the exclusions in `vite.config.ts`, update that list too.

- `tests/setup.ts` globally mocks `@/config/msal` (`tests/mocks/msal.ts`) and starts the MSW server (`tests/mocks/server.ts`) with `onUnhandledRequest: 'error'`, so every request a test makes needs a `server.use(...)` handler. It initializes English i18n before each test and clears storage, mocks, and timers after each test.
- Render with `renderApp(ui, route)` from `tests/helpers/render.tsx`. It provides the theme, a `MemoryRouter`, and a fresh QueryClient with retries off. Typed fixtures are in `tests/fixtures/`.
- Page tests mock `useAuth`. AuthProvider and route tests use the real provider with mocked MSAL.
- Don't raise timeouts to cover up flaky interactions. Wait for observable completion with scoped queries instead.

## Docs

`README.md` partly predates SSO and MUI (for example, it says auth isn't configured). Trust the code, `SSO-RBAC.md`, and `TESTING.md` over it. `VERIFICATION.md` records verification results.
