# Medaca frontend

Independent React application with Vite, strict TypeScript, React Router, TanStack Query, Axios, i18next, and reusable accessible components. All frontend development, configuration, documentation, dependencies and generated output stay in this directory. The Medaca root contains only `frontend/` and `backend/`.

## Setup

Use Node.js 24 LTS (>=24.15.0, <25) and npm. Run all commands from this directory:

```sh
cd frontend
npm ci
```

Copy `.env.example` to `.env` if you need to customize `VITE_API_BASE_URL` (default `http://localhost:3000/api/v1`). Every `VITE_` variable is publicly exposed in the browser bundle. Never place credentials here. Environment files are ignored by this application's `.gitignore`.

```sh
npm run dev
npm run format
npm run format:check
npm run lint
npm run type-check
npm test
npm run build
npm run verify
npm run preview
```

The app starts independently on port 5173. Start the backend separately to load the synthetic example records; when it is unavailable, the table shows a translated error and retry control. For production, serve `dist/` through a static host with an SPA fallback to `index.html`. Vite preview is for local build verification.

## Function menu routes

The landing page at `/` is the bilingual Medaca function menu. Each menu item has a dedicated route so its workflow can be implemented independently:

| Function                     | Route                         |
| ---------------------------- | ----------------------------- |
| Ultimarc Survey (Doctors)    | `/ultimarc-survey/doctors`    |
| Ultimarc Survey (Facilities) | `/ultimarc-survey/facilities` |
| Biological Data Reference    | `/biological-data-reference`  |
| Logout                       | `/logout`                     |

The destination routes currently show localized interim screens. Authentication is not configured, so `/logout` is a routed placeholder and does not terminate a session yet.

## Structure

```text
frontend/
├── AGENTS.md
├── README.md / VERIFICATION.md
├── .env.example / .gitignore / .nvmrc
├── .prettierrc.json / .prettierignore / eslint.config.js
├── package.json / package-lock.json / package-versions.json
├── tsconfig.json / vite.config.ts / index.html
└── src/
    ├── api/                       # configured Axios client
    ├── assets/
    ├── components/
    │   ├── common/               # Button, Loader, ErrorMessage, EmptyState, PageHeader, Modal
    │   ├── forms/                # Input and Select
    │   └── table/                # DataTable<T> and Pagination
    ├── config/                   # DEFAULT_LANGUAGE and public API URL
    ├── features/examples/        # typed query hook
    ├── hooks/
    ├── i18n/locales/{en,ja}/
    ├── layouts/
    ├── pages/
    ├── routes/
    ├── styles/global.css
    ├── test/
    ├── types/
    ├── utils/
    ├── App.tsx
    └── main.tsx
```

## Language and UI conventions

Set `DEFAULT_LANGUAGE` in `src/config/app.ts` to `'en'` or `'ja'`. English is the default. Rebuild or use the development server after changing it. Initialization sets the HTML language and document title. There is no language selector, detection or persisted override.

Put all visible labels, headings, buttons, validation messages, errors and accessibility labels in both `src/i18n/locales/en/common.json` and `src/i18n/locales/ja/common.json`. Translation parity is tested. Use `useTranslation()` in components.

Use strict TypeScript, named exports, `@/` aliases, existing components and global CSS tokens. Never use inline styles, CSS-in-JS, Tailwind or component-specific CSS. Form labels are associated with controls; table headers expose scope and sort state. The native modal dialog manages focus trapping and restoration; its parent must update `open` in `onClose`.

## Adding screens and table columns

Obtain the reference letter before implementing domain screens. Add pages under `src/pages/`, feature-specific API calls and hooks under `src/features/<feature>/`, and register routes in `src/routes/AppRoutes.tsx`.

Define columns as `Column<Row>[]` with stable IDs, translated headers and typed render callbacks. Provide a stable row key, server pagination metadata, callbacks for page and page-size changes, and optional sorting callbacks. Reset to page 1 when sorting, filtering or page size changes. The table does not slice or sort server results locally.

The example consumes `GET /api/v1/examples?page=1&pageSize=10&sort=asc`:

```json
{
  "data": [{ "id": 1, "labelKey": "sample.item" }],
  "meta": { "page": 1, "pageSize": 10, "totalItems": 57, "totalPages": 6 },
  "requestId": "correlation-id"
}
```

Errors use `{ "error": { "code": "VALIDATION_ERROR", "message": "VALIDATION_ERROR" }, "requestId": "correlation-id" }`. Render translated client messages rather than raw backend messages. Keep every Snowflake operation in the backend.

Dependencies are pinned with an independent lockfile. `package-versions.json` records the setup-time registry checks. TypeScript 6.0.3 satisfies the current typescript-eslint compatibility constraint. Run `npm run verify` before completing changes.
