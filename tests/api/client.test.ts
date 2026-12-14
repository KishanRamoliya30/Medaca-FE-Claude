import { beforeEach, it, expect, vi } from 'vitest';
import { http, HttpResponse } from 'msw';
import { InteractionRequiredAuthError } from '@azure/msal-browser';
import { apiClient, AUTH_SESSION_INVALID } from '@/api/client';
import { server } from '../mocks/server';
import { msal, account } from '../mocks/msal';
beforeEach(() => {
  msal.getActiveAccount.mockReturnValue(account);
  msal.getAllAccounts.mockReturnValue([account]);
  msal.acquireTokenSilent.mockResolvedValue({
    accessToken: 'test-access-token',
    account,
  });
});
it('adds the silently acquired bearer token', async () => {
  let authorization: string | null = null;
  server.use(
    http.get('*/probe', ({ request }) => {
      authorization = request.headers.get('authorization');
      return HttpResponse.json({ ok: true });
    }),
  );
  await apiClient.get('/probe');
  expect(authorization).toBe('Bearer test-access-token');
});
it('rejects unauthenticated requests before reaching the network', async () => {
  msal.getActiveAccount.mockReturnValue(null);
  msal.getAllAccounts.mockReturnValue([]);
  await expect(apiClient.get('/probe')).rejects.toThrow(
    'SSO authentication required',
  );
});
it('rejects missing access tokens', async () => {
  msal.acquireTokenSilent.mockResolvedValue({ accessToken: '', account });
  await expect(apiClient.get('/probe')).rejects.toThrow(
    'Missing API access token',
  );
});
it('invalidates sessions requiring interactive authentication', async () => {
  const listener = vi.fn();
  window.addEventListener(AUTH_SESSION_INVALID, listener);
  try {
    msal.acquireTokenSilent.mockRejectedValue(
      new InteractionRequiredAuthError(
        'interaction_required',
        'interaction required',
      ),
    );
    await expect(apiClient.get('/probe')).rejects.toBeInstanceOf(
      InteractionRequiredAuthError,
    );
    expect(listener).toHaveBeenCalledOnce();
  } finally {
    window.removeEventListener(AUTH_SESSION_INVALID, listener);
  }
});
it.each([
  [401, 'UNAUTHORIZED', true],
  [403, 'ROLE_ASSIGNMENT_REQUIRED', true],
  [403, 'INSUFFICIENT_SCOPE', true],
  [403, 'FORBIDDEN_ACCESS', false],
  [500, 'INTERNAL_ERROR', false],
])('handles response %i %s', async (status, code, invalidates) => {
  server.use(
    http.get('*/probe', () =>
      HttpResponse.json({ error: { code } }, { status: status as number }),
    ),
  );
  const listener = vi.fn();
  window.addEventListener(AUTH_SESSION_INVALID, listener);
  try {
    await expect(apiClient.get('/probe')).rejects.toBeDefined();
    expect(listener).toHaveBeenCalledTimes(invalidates ? 1 : 0);
  } finally {
    window.removeEventListener(AUTH_SESSION_INVALID, listener);
  }
});
it('allows legacy logout without an account', async () => {
  msal.getActiveAccount.mockReturnValue(null);
  msal.getAllAccounts.mockReturnValue([]);
  server.use(
    http.post('*/auth/logout', () => new HttpResponse(null, { status: 204 })),
  );
  expect((await apiClient.post('/auth/logout')).status).toBe(204);
});
