export function isAuthCallback(location: Pick<Location, 'hash' | 'search'>) {
  return [location.hash, location.search].some((part) => {
    const params = new URLSearchParams(part.slice(1));
    const state = params.get('state');
    if (!state) return false;
    if (params.has('code') || params.has('error')) return true;

    // Microsoft logout returns only MSAL state, without a code or error.
    // Recognize the popup envelope so ordinary state query parameters still
    // load the app. MSAL validates and delivers the response through its bridge.
    try {
      const encoded = state.split('|')[0] || '';
      const decoded: unknown = JSON.parse(
        atob(encoded.replace(/-/g, '+').replace(/_/g, '/')),
      );
      if (!decoded || typeof decoded !== 'object') return false;
      const envelope = decoded as {
        id?: unknown;
        meta?: { interactionType?: unknown };
      };
      return (
        typeof envelope.id === 'string' &&
        envelope.id.length > 0 &&
        envelope.meta?.interactionType === 'popup'
      );
    } catch {
      return false;
    }
  });
}

export async function completeAuthCallback() {
  const { broadcastResponseToMainFrame } =
    await import('@azure/msal-browser/redirect-bridge');
  await broadcastResponseToMainFrame();
}
