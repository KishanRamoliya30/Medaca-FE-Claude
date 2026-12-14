import { beforeEach, it, expect, vi } from 'vitest';
import { act, renderHook, waitFor } from '@testing-library/react';
import { QueryClientProvider } from '@tanstack/react-query';
import { useMsal } from '@azure/msal-react';
import { InteractionStatus } from '@azure/msal-browser';
import { http, HttpResponse } from 'msw';
import type { ReactNode } from 'react';
import { AuthProvider, useAuth } from '@/features/auth/AuthContext';
import { AUTH_SESSION_INVALID } from '@/api/client';
import { createQueryClient } from '../../helpers/render';
import { server } from '../../mocks/server';
import { msal, account } from '../../mocks/msal';
import { user } from '../../fixtures/auth';
vi.mock('@azure/msal-react', () => ({ useMsal: vi.fn() }));
beforeEach(() => {
  msal.getActiveAccount.mockReturnValue(account);
  msal.getAllAccounts.mockReturnValue([account]);
  msal.acquireTokenSilent.mockResolvedValue({
    accessToken: 'test-access-token',
    account,
  });
  msal.loginPopup.mockResolvedValue({
    accessToken: 'test-access-token',
    account,
  });
  msal.logoutPopup.mockResolvedValue(undefined);
  vi.mocked(useMsal).mockReturnValue({
    instance: msal,
    inProgress: InteractionStatus.None,
    accounts: [account],
  } as unknown as ReturnType<typeof useMsal>);
  server.use(
    http.get('*/auth/me', () => HttpResponse.json({ data: { user } })),
    http.post('*/auth/logout', () => new HttpResponse(null, { status: 204 })),
  );
});
function setup() {
  const client = createQueryClient();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>
      <AuthProvider>{children}</AuthProvider>
    </QueryClientProvider>
  );
  return { ...renderHook(() => useAuth(), { wrapper }), client };
}
it('restores the user and checks explicit permissions', async () => {
  localStorage.setItem('medaca_jwt_token', 'legacy');
  const { result } = setup();
  await waitFor(() => expect(result.current.isAuthenticated).toBe(true));
  expect(localStorage.getItem('medaca_jwt_token')).toBeNull();
  expect(result.current.canView('doctors')).toBe(true);
  expect(result.current.canExport('facilities')).toBe(true);
});
it('starts anonymously when there is no cached account', async () => {
  msal.getActiveAccount.mockReturnValue(null);
  msal.getAllAccounts.mockReturnValue([]);
  const { result } = setup();
  await waitFor(() => expect(result.current.isLoading).toBe(false));
  expect(result.current.isAuthenticated).toBe(false);
  expect(result.current.hasPermission('doctors:view')).toBe(false);
});
it('rejects invalid backend user roles', async () => {
  server.use(
    http.get('*/auth/me', () =>
      HttpResponse.json({ data: { user: { ...user, role: 'UNKNOWN' } } }),
    ),
  );
  const { result } = setup();
  await waitFor(() => expect(result.current.isLoading).toBe(false));
  expect(result.current.isAuthenticated).toBe(false);
  expect(result.current.authError).toBeTruthy();
});
it('invalidates user state and clears private query data', async () => {
  const { result, client } = setup();
  await waitFor(() => expect(result.current.isAuthenticated).toBe(true));
  client.setQueryData(['private'], { secret: 'synthetic' });
  act(() => window.dispatchEvent(new Event(AUTH_SESSION_INVALID)));
  expect(result.current.isAuthenticated).toBe(false);
  expect(client.getQueryData(['private'])).toBeUndefined();
});
it('logs in through MSAL and gets backend permissions', async () => {
  msal.getActiveAccount.mockReturnValue(null);
  msal.getAllAccounts.mockReturnValue([]);
  const { result } = setup();
  await waitFor(() => expect(result.current.isLoading).toBe(false));
  msal.getActiveAccount.mockReturnValue(account);
  await act(() => result.current.loginWithSSO());
  expect(msal.loginPopup).toHaveBeenCalledOnce();
  expect(result.current.user).toEqual(user);
});
it.each([
  ['user_cancelled', false],
  ['popup_window_error', true],
  ['timed_out', true],
])('handles popup error %s', async (errorCode, visible) => {
  msal.getActiveAccount.mockReturnValue(null);
  msal.getAllAccounts.mockReturnValue([]);
  const { result } = setup();
  await waitFor(() => expect(result.current.isLoading).toBe(false));
  msal.loginPopup.mockRejectedValue({ errorCode });
  await act(() => result.current.loginWithSSO());
  expect(Boolean(result.current.authError)).toBe(visible);
  expect(result.current.isLoading).toBe(false);
});
it('clears authentication on logout even if the provider popup fails', async () => {
  const { result } = setup();
  await waitFor(() => expect(result.current.isAuthenticated).toBe(true));
  msal.logoutPopup.mockRejectedValue(new Error('popup failed'));
  await act(() => result.current.logout());
  expect(result.current.isAuthenticated).toBe(false);
  expect(msal.clearCache).toHaveBeenCalledWith({ account });
});
it('requires an AuthProvider', () => {
  expect(() => renderHook(() => useAuth())).toThrow(
    'useAuth must be used within an AuthProvider',
  );
});

it('handles HTTP 403 on backend user acquisition during login', async () => {
  msal.getActiveAccount.mockReturnValue(null);
  msal.getAllAccounts.mockReturnValue([]);
  server.use(
    http.get('*/auth/me', () =>
      HttpResponse.json({ error: { code: 'ROLE_REQUIRED' } }, { status: 403 }),
    ),
  );
  const { result } = setup();
  await waitFor(() => expect(result.current.isLoading).toBe(false));
  msal.getActiveAccount.mockReturnValue(account);
  await act(() => result.current.loginWithSSO());
  expect(result.current.authError).toBeTruthy();
});

it('handles SSO_NOT_CONFIGURED error during login', async () => {
  msal.getActiveAccount.mockReturnValue(null);
  msal.getAllAccounts.mockReturnValue([]);
  server.use(
    http.get('*/auth/me', () =>
      HttpResponse.json(
        { error: { code: 'SSO_NOT_CONFIGURED' } },
        { status: 400 },
      ),
    ),
  );
  const { result } = setup();
  await waitFor(() => expect(result.current.isLoading).toBe(false));
  msal.getActiveAccount.mockReturnValue(account);
  await act(() => result.current.loginWithSSO());
  expect(result.current.authError).toBeTruthy();
});

it('throws error when login popup returns empty access token', async () => {
  msal.getActiveAccount.mockReturnValue(null);
  msal.getAllAccounts.mockReturnValue([]);
  const { result } = setup();
  await waitFor(() => expect(result.current.isLoading).toBe(false));
  msal.loginPopup.mockResolvedValue({
    accessToken: '',
    account,
  });
  await act(() => result.current.loginWithSSO());
  expect(result.current.authError).toBeTruthy();
});
