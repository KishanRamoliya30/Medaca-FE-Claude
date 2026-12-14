import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: {
    maxWorkers: 4,
    testTimeout: 15000,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      clean: true, // Remove stale report entries when the measured scope changes.
      include: ['src/**/*.{ts,tsx}'],
      // Keep this explicit list aligned with the rationale in TESTING.md.
      // Keep behavioral config and index files: MSAL validation and i18n.
      exclude: [
        'src/**/*.d.ts', // Declarations have no runtime behavior.
        'src/main.tsx', // Entry-point dispatch; callback logic stays included.
        'src/bootstrap.tsx', // Browser/provider initialization and React mounting.
        'src/App.tsx', // Provider composition and fixed QueryClient defaults.
        'src/types/**', // Type contracts and the static role/permission map.
        'src/config/app.ts', // Environment constants with fixed fallbacks.
        'src/styles/tokens.ts', // Static design tokens.
        'src/styles/theme.ts', // Declarative MUI theme configuration.
        'src/styles/index.ts', // Barrel exports only.
        'src/features/examples/**', // Demo API code, outside production workflows.
        'src/components/common/EmptyState.tsx', // Static translated status text.
        'src/components/common/ErrorMessage.tsx', // Message and retry prop forwarding only.
        'src/components/common/ConfirmationDialog.tsx', // Dialog prop forwarding; logout flows test its consumers.
        'src/components/common/Icon.tsx', // Decorative SVG lookup/rendering.
        'src/components/common/Loader.tsx', // Presentational spinner/overlay.
        'src/components/common/Modal.tsx', // Unused MUI wrapper; only forwards open/close props.
        'src/components/common/PageHeader.tsx', // Title/description presentation.
        'src/components/forms/Input.tsx', // Unused TextField wrapper; no validation or event transformation.
        'src/components/forms/Select.tsx', // Unused Select wrapper; superseded by native MUI Select.
        'src/components/table/DataTable.tsx', // Unused legacy table; superseded by MedacaDataTable.
        'src/components/table/Pagination.tsx', // Unused legacy pagination; superseded by DoctorPagination.
      ],
      reporter: ['text', 'html', 'lcov', 'json-summary'],
    },
    clearMocks: true,
  },
});
