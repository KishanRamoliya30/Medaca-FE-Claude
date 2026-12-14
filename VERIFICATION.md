# Frontend verification

## Folder isolation

- All frontend source, tooling, documentation, metadata, dependencies and generated output are contained in `frontend/`.
- Local `.gitignore`, `.prettierrc.json`, `.prettierignore`, `.nvmrc`, `.npmrc` and `AGENTS.md` replace inherited root configuration.
- Removed the `medaca: file:..` dependency and its lockfile/package link.
- `npm run verify` runs formatting, lint, strict type-checking, tests and a production build from this directory.
- The Medaca root contains only `frontend/` and `backend/`.

## Verification commands

Run from `frontend/` using Node 24 LTS:

```sh
npm install --offline --ignore-scripts --no-audit --no-fund --cache .npm-cache
npm run format
npm run verify
```

The offline install reconciles the existing installation and lockfile without adding dependencies. For a fresh checkout use `npm ci`. The application-local npm cache is ignored by Git, Prettier and ESLint.

## Existing behavior coverage

Five tests cover accessible table controls, loading/error/empty states, sorting callbacks, Japanese configuration and translation-key parity. During initial setup, live browser checks confirmed page navigation, server sorting, page size changes, Japanese rendering and a narrow viewport without document overflow. English remains the configured default.

The local machine's default npm launcher was broken and its system Node was older than the supported runtime; checks use the available bundled Node 24.19.0 and working npm CLI explicitly. Application commands do not depend on root tooling.
