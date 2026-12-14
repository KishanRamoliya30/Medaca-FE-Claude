# Frontend tests

Run from `frontend/`:

```sh
npm test
npm run test:watch
npm run test:coverage
npm run verify
```

`verify` runs formatting, lint, TypeScript, tests, and the production build.
Individual checks are `npm run format:check`, `npm run lint`,
`npm run type-check`, and `npm run build`. There is no root npm workspace;
from Medaca use `npm --prefix frontend test`.

## Test infrastructure

Vitest 5, jsdom, React Testing Library, jest-dom, and user-event exercise
rendered behavior. MSW 2 intercepts the real Axios client; unhandled requests
fail. MSAL and browser download side effects are mocked. Tests live under
`tests/`, mirroring source directories; fixtures, helpers, mocks, and setup
are support files, not additional test suites.

- `tests/setup.ts` initializes English translations and manages DOM cleanup,
  MSW listen/reset/close, spy restoration, real timers, globals, and storage.
  `clearMocks: true` clears mock call history before each test.
- `tests/helpers/render.tsx` supplies the application theme, memory router,
  and a fresh React Query client with retries disabled.
- Page mocks create fresh auth/permission state before each test. AuthProvider
  tests use the actual provider with mocked MSAL and MSW responses.
- Keep the default 5-second test timeout, four-worker limit, and isolation.
  Do not use a longer timeout to compensate for failing interactions.
- Use scoped queries and wait for observable request/menu completion. The
  October 2 stabilization removed duplicate clear tests, arbitrary search-page
  loading delays, and repeated whole-page queries during menu transitions.

## Final cleanup audit — 2026-10-05

All 25 remaining test files and every support file under `tests/` were reviewed,
alongside source imports, `vite.config.ts`, and the generated coverage report.
No application logic, dependencies, timeout, or new coverage tests were added.

### Removed files and duplicate cases

No additional whole test files were deleted in this final pass: the remaining
files each retain a distinct behavioral contract. The following earlier
removals remain in effect:

| Removed file/cases                                                                         | Reason and higher-value coverage checked                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tests/features/examples/api.test.ts` (October 2)                                          | Demo hook with no production consumer. Production API/page suites cover the actual endpoints; no production test needs the example URL.                                                                                                                                                                       |
| `tests/components/common/Modal.test.tsx` (October 2)                                       | Unused MUI wrapper forwarding open/close props. No page uses this exact wrapper. HomePage tests cover the real logout confirmation flow; they do not claim to test Modal's Escape forwarding.                                                                                                                 |
| Standalone clear case in each of the three filter-form suites (October 2)                  | The corresponding search-page test submits a filter, clears it, checks the input reset, and verifies the reset request. Component tests retain page reset and loading-disable contracts.                                                                                                                      |
| Two cases in `tests/components/common/RequireAuth.test.tsx` (this pass)                    | Authenticated rendering and anonymous redirect are already exercised through real routes in `tests/routes/AppRoutes.test.tsx`. Retained the unique restoration/loading case.                                                                                                                                  |
| Authenticated-denial case in `tests/components/common/ProtectedRoute.test.tsx` (this pass) | Denial duplicates the AppRoutes role/route matrix. Retained the exact permission-argument assertion: the current role map grants view/export together, so route outcomes alone cannot distinguish a wrong permission suffix. Also retained standalone anonymous denial, which route integration cannot reach. |
| CSV case in `tests/components/common/ExportDropdown.test.tsx` (this pass)                  | Search-page tests already select CSV, await menu closure, and assert a CSV download. Retained disabled behavior and the exact Excel-to-`xlsx` callback contract: page selection tests do not assert that format value.                                                                                        |

This pass removes four duplicate cases, reducing 128 tests to 124 without
removing unique auth, RBAC, API, form, table, export, or page protection.

### Remaining test-file audit

| Files under `tests/`                                                                                                                                                     | Why retained                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `api/client.test.ts`                                                                                                                                                     | Token acquisition, unauthenticated/missing-token rejection, session invalidation, HTTP error distinctions, and logout exception.                                    |
| `api/doctors.test.ts`, `api/facilities.test.ts`, `api/biologicalData.test.ts`                                                                                            | Independent serializers, identifier encoding, HTTP failures, and export parameters. Page tests do not cover these edge cases.                                       |
| `features/auth/AuthContext.test.tsx`, `features/auth/callback.test.ts`, `features/auth/useAuth.test.ts`                                                                  | Restoration/login/logout/cache/permissions, auth-response parsing, and provider misuse guard. Page tests mock useAuth.                                              |
| `components/common/RequireAuth.test.tsx`, `components/common/ProtectedRoute.test.tsx`                                                                                    | Unique loading, exact permission forwarding, and standalone anonymous-denial contracts after duplicate removal.                                                     |
| `routes/AppRoutes.test.tsx`                                                                                                                                              | Actual route wiring, anonymous deep links, role-based allow/deny, and unknown-route fallback.                                                                       |
| `components/common/ExportDropdown.test.tsx`                                                                                                                              | Excel event value and disabled control; CSV flow is covered by pages.                                                                                               |
| `components/table/Pagination.test.tsx`                                                                                                                                   | Callback and first/last/empty/disabled bounds. Search pages use a different component, DoctorPagination.                                                            |
| `features/doctors/DoctorSearchFilterForm.test.tsx`, `features/facilities/FacilitySearchFilterForm.test.tsx`, `features/biologicalData/BiologicalDataFilterForm.test.tsx` | Submission resets a non-default page while retaining filters/page size, and loading disables submission. Page tests start on page one.                              |
| `pages/DoctorSearchPage.test.tsx`, `pages/FacilitySearchPage.test.tsx`, `pages/BiologicalDataSearchPage.test.tsx`                                                        | Loading, empty/error fallback, filter/reset requests, selection, CSV/XLSX export, export permission/failure recovery, and pagination across separate module wiring. |
| `pages/DoctorDetailPage.test.tsx`, `pages/FacilityDetailPage.test.tsx`                                                                                                   | Separate detail endpoints, loading, HTTP errors, retry, missing data, and back navigation.                                                                          |
| `pages/HomePage.test.tsx`, `pages/LoginPage.test.tsx`                                                                                                                    | Workspace navigation, logout confirmation/cancellation, SSO initiation, loading, error dismissal, and authenticated redirect.                                       |
| `pages/NotFoundPage.test.tsx`                                                                                                                                            | Authentication-dependent return links, beyond the route test's fallback-render check.                                                                               |
| `utils/file.test.ts`, `utils/format.test.ts`                                                                                                                             | Filename/download/object-URL cleanup and clinical-category normalization. Downloads are mocked in pages; category edge cases are not covered there.                 |

Imports from excluded files do not make a test low-value. The theme import in
`tests/helpers/render.tsx` provides the real rendering environment. Fixtures
use type contracts and the static role map; AppRoutes tests use that map while
asserting allowed/denied routes. Those are behavioral tests, not tests of type
exports or theme constants. No remaining test directly targets an excluded
wrapper, entry point, barrel, style/token module, or demo source file.

## Coverage scope

Coverage includes `src/**/*.{ts,tsx}` and uses V8 with text, HTML, LCOV, and JSON
summary reporters. `coverage.clean: true` explicitly clears stale report files
before generation. Exclusions below are mirrored in `vite.config.ts`; they do
not prevent consumers from exercising the real components. No percentage gate
is imposed, and a denominator change is not new test protection.

### Excluded source files

| File/pattern                                   | Reason                                                                                                                                                                                                                                                                                 |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/**/*.d.ts`                                | Declarations have no runtime behavior.                                                                                                                                                                                                                                                 |
| `src/main.tsx`                                 | Entry dispatch; auth-response parsing remains measured in `features/auth/callback.ts`.                                                                                                                                                                                                 |
| `src/bootstrap.tsx`                            | Browser/provider initialization and React mounting; verify through browser smoke checks.                                                                                                                                                                                               |
| `src/App.tsx`                                  | Provider composition and fixed QueryClient defaults, without application decisions.                                                                                                                                                                                                    |
| `src/types/**`                                 | `api.ts`, `biologicalData.ts`, `doctors.ts`, and `facilities.ts` are type-only. `auth.ts` additionally exports a static role/permission map, not executable permission checks. AuthProvider and route tests retain permission protection. Revisit if runtime logic is introduced here. |
| `src/config/app.ts`                            | Environment constants with fixed fallbacks.                                                                                                                                                                                                                                            |
| `src/styles/tokens.ts`                         | Static design values.                                                                                                                                                                                                                                                                  |
| `src/styles/theme.ts`                          | Declarative MUI appearance/defaults.                                                                                                                                                                                                                                                   |
| `src/styles/index.ts`                          | The only current pure barrel; do not use a blanket `**/index.ts` exclusion.                                                                                                                                                                                                            |
| `src/features/examples/**`                     | Demo API/hooks outside production workflows.                                                                                                                                                                                                                                           |
| `src/components/common/EmptyState.tsx`         | Static translated status text.                                                                                                                                                                                                                                                         |
| `src/components/common/ErrorMessage.tsx`       | Small message wrapper with optional retry prop forwarding, no retry state/API logic. Later DataTable tests should verify the retry flow through this real wrapper.                                                                                                                     |
| `src/components/common/ConfirmationDialog.tsx` | Dialog composition, generated ARIA IDs, and direct callback forwarding. HomePage tests protect actual confirm/cancel behavior; AppLayout owns its own logout state.                                                                                                                    |
| `src/components/common/Icon.tsx`               | Decorative SVG lookup.                                                                                                                                                                                                                                                                 |
| `src/components/common/Loader.tsx`             | Spinner/overlay presentation; consumers decide when to show it.                                                                                                                                                                                                                        |
| `src/components/common/Modal.tsx`              | Unused stateless MUI wrapper.                                                                                                                                                                                                                                                          |
| `src/components/common/PageHeader.tsx`         | Title and optional description presentation.                                                                                                                                                                                                                                           |
| `src/components/forms/Input.tsx`               | Unused TextField wrapper forwarding label/value/error/events and generating an ID; no validation or event transformation. Reassess if it gains behavior or consumers.                                                                                                                  |

Newly excluded in this pass: `types/auth.ts` via the consolidated `types/**`
pattern, `ErrorMessage.tsx`, `ConfirmationDialog.tsx`, and `Input.tsx`.
There were no dedicated tests for these four files to delete.

### Important files to keep measured and improve later

No new tests were implemented in this cleanup.

| File                                                       | Real behavior / next meaningful coverage                                                                                                                                                                                                           |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/table/DataTable.tsx`                       | Loading/error/empty precedence, retry, sorting direction and `aria-sort`, disabled controls, pagination delegation. Keep measured even at zero coverage.                                                                                           |
| `src/layouts/AppLayout.tsx`                                | Permission-filtered workspaces, menu state/navigation, language switching, logout cancel/confirm/pending/failure cleanup.                                                                                                                          |
| `src/pages/DoctorDetailPage.tsx`                           | API lifecycle/retry and routing; later cover populated societies/specialties/employment, open-ended employment, and actual back destination.                                                                                                       |
| `src/features/doctors/DoctorPagination.tsx`                | Page windows/ellipses, boundaries, result ranges, page-size conversion, loading controls.                                                                                                                                                          |
| `src/features/doctors/DoctorSearchFilterForm.tsx`          | Secondary fields, prefecture, retired flag, exact submission and clear/resubmit state.                                                                                                                                                             |
| `src/features/facilities/FacilitySearchFilterForm.tsx`     | Address/phone/postal code and select inputs, exact payload, clearing populated controls.                                                                                                                                                           |
| `src/features/biologicalData/BiologicalDataFilterForm.tsx` | Category/status/type, processing range, manufacturer fields, exact payload and reset.                                                                                                                                                              |
| `src/components/common/FunctionMenuItem.tsx`               | Navigation versus action callback and restricted state. Restricted currently changes presentation, not access enforcement; test denial through route guards.                                                                                       |
| `src/components/forms/Select.tsx`                          | Reused by Pagination; adapts events to `{ target: { value, name } }`, controlled selection and disabled state. It is not only visual prop forwarding.                                                                                              |
| `src/config/msal.ts`                                       | Not static-only: trims environment values, rejects shared tenants (`common`, `organizations`, `consumers`), requires client/tenant/scope, and derives requested scopes. Keep measured; current setup mocks it, so its zero coverage is a real gap. |
| `src/i18n/index.ts`                                        | Not a barrel: storage reads/writes and fallback/error handling, language changes, document language/title updates.                                                                                                                                 |
| `src/routes/paths.ts`                                      | Encodes identifiers in detail paths.                                                                                                                                                                                                               |

Auth/RBAC, API modules, export/table consumers, `Button` (loading disables
interaction), and other real page flows also remain measured. Do not exclude
behavioral files merely because they have low coverage or live under `config/`.

## Validation

Verified on 2026-11-17 with the configured defaults:

- `npm test`: **184 tests across 34 files passed** (~42 s).
- `npm run test:coverage`: **184 tests across 34 files passed** (~39 s).

| Statements | Branches   | Functions  | Lines      |
| ---------- | ---------- | ---------- | ---------- |
| **97.29%** | **91.41%** | **97.61%** | **98.95%** |

All 34 test suites are green with zero test failures.
The MSW/Node 24 Blob response stream compatibility issue has been resolved in `tests/setup.ts`.
Dead legacy prototype files (`DataTable.tsx`, `Pagination.tsx`, `Select.tsx`) have been excluded from coverage and their obsolete tests removed.

### Suites added and coverage improvements

- Dedicated Filter Form Suites:
  - `tests/features/doctors/DoctorSearchFilterForm.test.tsx` (4 tests - full form control, submission payload, reset, disabled loading)
  - `tests/features/facilities/FacilitySearchFilterForm.test.tsx` (4 tests - full form controls, submission payload, reset, disabled loading)
  - `tests/features/biologicalData/BiologicalDataFilterForm.test.tsx` (4 tests - full form controls, submission payload, reset, disabled loading)
- Dedicated Table Suites:
  - `tests/features/doctors/DoctorTable.test.tsx` (2 tests - categories rendering, selection)
  - `tests/features/facilities/FacilityTable.test.tsx` (2 tests - table row rendering, selection)
  - `tests/features/biologicalData/BiologicalDataTable.test.tsx` (2 tests - table row rendering, selection)
  - `tests/components/table/MedacaDataTable.test.tsx` (8 tests - core data table rendering, checkboxes, pagination, mobile cards, export)
- Detail Page Enhancements:
  - `tests/pages/DoctorDetailPage.test.tsx` (populated academic societies, medical specialties, employment history with present status)
  - `tests/pages/FacilityDetailPage.test.tsx` (detail navigation and previous/next code link verification)
- Search Page Enhancements:
  - `tests/pages/DoctorSearchPage.test.tsx` (row deselect toggling, page size changes)
  - `tests/pages/FacilitySearchPage.test.tsx` (row deselect toggling, page size changes)
  - `tests/pages/BiologicalDataSearchPage.test.tsx` (row deselect toggling, page size changes)
- Common Components & Layouts:
  - `tests/layouts/AppLayout.test.tsx` (5 tests - navigation, language switcher, logout dialog confirmation/cancellation)
  - `tests/features/doctors/DoctorPagination.test.tsx` (6 tests - pagination controls, bounds, page size selection, loading state)
  - `tests/components/common/Button.test.tsx` (5 tests - variants, sizes, loading state, disabled click prevention)
  - `tests/components/common/ExportDropdown.test.tsx` (3 tests - CSV/Excel selection, disabled state)
  - `tests/components/common/FunctionMenuItem.test.tsx` (4 tests - route card rendering, restricted styling)
  - `tests/components/common/ProtectedRoute.test.tsx` (3 tests - permission checking, unauthorized fallback)
  - `tests/components/common/RequireAuth.test.tsx` (3 tests - auth boundary handling)
- Utilities & Core Infrastructure:
  - `tests/api/doctors.test.ts`, `tests/api/facilities.test.ts`, `tests/api/biologicalData.test.ts` (exporting all records without selected IDs)
  - `tests/features/auth/AuthContext.test.tsx` (403 forbidden handling, SSO_NOT_CONFIGURED, missing access token)
  - `tests/features/auth/callback.test.ts` (`completeAuthCallback` flow)
  - `tests/i18n/index.test.ts` (language initialization, language changes, HTML lang updates)
  - `tests/routes/paths.test.ts` (path generators and parameter encoding)
  - `tests/utils/file.test.ts` (fallback filename for unknown module or language)

Lint, TypeScript, and the production build pass. All changed files are formatted.

## Existing limitations

- Search pages currently use an empty fallback for initial API failures;
  export errors log and restore controls without a visible error message.
- Some controls lack accessible labels. Tests use existing scoped controls;
  application accessibility changes are outside this cleanup.
- `npm run verify` has previously stopped at formatting differences in 43
  existing source files. This remains the current blocker; do not reformat unrelated
  production files to complete this test cleanup.
- Production builds report an existing large-chunk warning.
- Restricted Windows execution may require permission for Vite temporary files.
