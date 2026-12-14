import axios from 'axios';
import { InteractionRequiredAuthError } from '@azure/msal-browser';
import { API_BASE_URL } from '@/config/app';
import { msalInstance, loginRequest, isSSOConfigured } from '@/config/msal';

export const AUTH_SESSION_INVALID = 'medaca:auth-session-invalid';
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: false,
  headers: { Accept: 'application/json' },
});

apiClient.interceptors.request.use(async (config) => {
  // The logout endpoint only expires legacy cookies; Microsoft logout is handled by MSAL.
  if (config.url === '/auth/logout') return config;
  const account =
    msalInstance.getActiveAccount() || msalInstance.getAllAccounts()[0];
  if (!account || !isSSOConfigured)
    throw new Error('SSO authentication required');
  try {
    const response = await msalInstance.acquireTokenSilent({
      ...loginRequest,
      account,
    });
    if (!response.accessToken) throw new Error('Missing API access token');
    config.headers.Authorization = `Bearer ${response.accessToken}`;
    return config;
  } catch (error) {
    if (error instanceof InteractionRequiredAuthError)
      window.dispatchEvent(new Event(AUTH_SESSION_INVALID));
    throw error;
  }
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const code = error.response?.data?.error?.code;
      if (
        error.response?.status === 401 ||
        ['ROLE_ASSIGNMENT_REQUIRED', 'INSUFFICIENT_SCOPE'].includes(code)
      ) {
        window.dispatchEvent(new Event(AUTH_SESSION_INVALID));
      }
    }
    return Promise.reject(error);
  },
);
