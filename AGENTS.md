# Frontend working agreements

- Read the existing structure before editing; preserve independent frontend/backend applications.
- Keep TypeScript strict. Never introduce unnecessary `any`.
- Reuse existing components, hooks, services, and utilities.
- Put all visible UI text in both English and Japanese translation files.
- Never add a language selector unless explicitly requested.
- Use global CSS and existing design tokens, never inline styles or component CSS.
- Never expose, print, log, or commit secrets. Keep Snowflake access exclusively in the backend.
- Always parameterize database values; never interpolate user input into SQL.
- Add or update tests for modified functionality.
- Run formatting, lint, type-check, tests, and builds before completing work.
- Avoid unrelated changes.
- Ask for the reference letter before implementing domain-specific APIs or screens.

- Perform all frontend development inside this directory. Never create or modify files at the Medaca root.
- Keep configuration, documentation, scripts, generated output, and dependency files within this application.
- Run commands from this directory; use npm run verify before completing changes.
