import '@testing-library/jest-dom/vitest';
import { afterAll, afterEach, beforeAll, beforeEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import { initializeI18n } from '@/i18n';
import { server } from './mocks/server';

if (typeof Blob.prototype.stream !== 'function') {
  Blob.prototype.stream = function () {
    return new ReadableStream({
      pull: async (controller) => {
        controller.enqueue(new Uint8Array(await this.arrayBuffer()));
        controller.close();
      },
    });
  };
}
vi.mock('@/config/msal', async () => {
  const { msal } = await import('./mocks/msal');
  return {
    msalInstance: msal,
    loginRequest: { scopes: ['test-scope'] },
    isSSOConfigured: true,
  };
});
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
beforeEach(async () => {
  await initializeI18n('en');
});
afterEach(() => {
  cleanup();
  server.resetHandlers();
  vi.restoreAllMocks();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  localStorage.clear();
  sessionStorage.clear();
});
afterAll(() => server.close());
