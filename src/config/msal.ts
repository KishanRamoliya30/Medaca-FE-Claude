import { Configuration, PublicClientApplication } from '@azure/msal-browser';

const clientId = import.meta.env.VITE_MSAL_CLIENT_ID?.trim() || '';
const tenantId = import.meta.env.VITE_MSAL_TENANT_ID?.trim() || '';
export const apiScope = import.meta.env.VITE_ENTRA_API_SCOPE?.trim() || '';
export const isSSOConfigured = Boolean(
  clientId &&
  tenantId &&
  !['common', 'organizations', 'consumers'].includes(tenantId) &&
  apiScope,
);

export const msalConfig: Configuration = {
  auth: {
    clientId,
    authority: `https://login.microsoftonline.com/${tenantId || 'common'}`,
    redirectUri: window.location.origin,
    postLogoutRedirectUri: window.location.origin,
  },
  cache: { cacheLocation: 'sessionStorage' },
};

export const loginRequest = { scopes: apiScope ? [apiScope] : [] };
export const msalInstance = new PublicClientApplication(msalConfig);
