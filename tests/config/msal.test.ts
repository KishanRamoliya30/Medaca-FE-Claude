import { describe, expect, it, vi } from 'vitest';

vi.unmock('@/config/msal');

describe('msal config', () => {
  it('exports msal configuration, login request, and instance', async () => {
    const actual =
      await vi.importActual<typeof import('@/config/msal')>('@/config/msal');
    expect(actual.msalConfig).toBeDefined();
    expect(actual.msalConfig.cache?.cacheLocation).toBe('sessionStorage');
    expect(actual.msalConfig.auth?.redirectUri).toBe(window.location.origin);
    expect(actual.msalConfig.auth?.postLogoutRedirectUri).toBe(
      window.location.origin,
    );
    expect(actual.msalConfig.auth?.authority).toContain(
      'https://login.microsoftonline.com/',
    );
    expect(actual.msalInstance).toBeDefined();
    expect(actual.loginRequest).toBeDefined();
    expect(Array.isArray(actual.loginRequest.scopes)).toBe(true);
    expect(typeof actual.isSSOConfigured).toBe('boolean');
  });
});
