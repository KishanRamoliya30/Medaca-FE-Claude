import { vi } from 'vitest';
export const account = {
  homeAccountId: 'test-account',
  localAccountId: 'test-account',
  environment: 'test',
  tenantId: 'test-tenant',
  username: 'test@example.test',
};
export const msal = {
  getActiveAccount: vi.fn().mockReturnValue(account),
  getAllAccounts: vi.fn().mockReturnValue([account]),
  setActiveAccount: vi.fn(),
  acquireTokenSilent: vi
    .fn()
    .mockResolvedValue({ accessToken: 'test-access-token', account }),
  loginPopup: vi
    .fn()
    .mockResolvedValue({ accessToken: 'test-access-token', account }),
  logoutPopup: vi.fn().mockResolvedValue(undefined),
  clearCache: vi.fn().mockResolvedValue(undefined),
};
