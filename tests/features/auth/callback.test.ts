import { it, expect, vi } from 'vitest';
import { isAuthCallback, completeAuthCallback } from '@/features/auth/callback';

it.each([
  { hash: '#code=abc&state=test', search: '' },
  { hash: '', search: '?error=denied&state=test' },
])('recognizes auth responses %j', (location) => {
  expect(isAuthCallback(location)).toBe(true);
});

it.each(['', '?code=abc', '?state=ordinary', '?state=%%%'])(
  'ignores non-callback and malformed query %s',
  (search) => {
    expect(isAuthCallback({ hash: '', search })).toBe(false);
  },
);

it('recognizes popup logout envelopes only', () => {
  const state = btoa(
    JSON.stringify({ id: 'test', meta: { interactionType: 'popup' } }),
  );
  expect(
    isAuthCallback({ hash: '#state=' + encodeURIComponent(state), search: '' }),
  ).toBe(true);
});

it('calls broadcastResponseToMainFrame in completeAuthCallback', async () => {
  const broadcastMock = vi.fn().mockResolvedValue(undefined);
  vi.doMock('@azure/msal-browser/redirect-bridge', () => ({
    broadcastResponseToMainFrame: broadcastMock,
  }));
  await completeAuthCallback();
  expect(broadcastMock).toHaveBeenCalled();
});
