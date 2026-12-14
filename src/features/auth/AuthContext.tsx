import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useMsal } from '@azure/msal-react';
import { InteractionStatus } from '@azure/msal-browser';
import { useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { type AuthUser, type Permission, ROLE_PERMISSIONS } from '@/types/auth';
import { apiClient, AUTH_SESSION_INVALID } from '@/api/client';
import { loginRequest, isSSOConfigured } from '@/config/msal';
import { i18n } from '@/i18n';

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  authError: string | null;
  hasPermission: (permission: Permission) => boolean;
  canView: (module: 'doctors' | 'facilities' | 'biological_data') => boolean;
  canExport: (module: 'doctors' | 'facilities' | 'biological_data') => boolean;
  loginWithSSO: () => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);

async function getBackendUser(): Promise<AuthUser> {
  const response = await apiClient.get('/auth/me');
  const user: AuthUser | undefined = response.data?.data?.user;
  if (
    !user ||
    !Object.hasOwn(ROLE_PERMISSIONS, user.role) ||
    !Array.isArray(user.permissions)
  ) {
    throw new Error('Invalid backend user');
  }
  return user;
}

function loginError(error: unknown) {
  if (
    axios.isAxiosError(error) &&
    error.response?.data?.error?.code === 'SSO_NOT_CONFIGURED'
  )
    return i18n.t('auth.ssoNotConfigured');
  if (axios.isAxiosError(error) && error.response?.status === 403)
    return i18n.t('auth.roleRequired');
  const code =
    error && typeof error === 'object' && 'errorCode' in error
      ? String(error.errorCode)
      : '';
  if (['user_cancelled', 'popup_window_closed', 'user_declined'].includes(code))
    return null;
  if (['popup_window_error', 'empty_window_error'].includes(code))
    return i18n.t('auth.popupBlocked');
  if (['timed_out', 'monitor_popup_timeout'].includes(code))
    return i18n.t('auth.popupTimeout');
  return i18n.t('auth.ssoFailed');
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { instance, inProgress } = useMsal();
  const queryClient = useQueryClient();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const pending = useRef(false);
  const restored = useRef(false);
  const generation = useRef(0);
  const clearError = useCallback(() => setAuthError(null), []);

  useEffect(() => {
    localStorage.removeItem('medaca_jwt_token');
    const invalidate = () => {
      generation.current++;
      setUser(null);
      queryClient.clear();
    };
    window.addEventListener(AUTH_SESSION_INVALID, invalidate);
    return () => window.removeEventListener(AUTH_SESSION_INVALID, invalidate);
  }, [queryClient]);

  useEffect(() => {
    if (inProgress !== InteractionStatus.None || restored.current) return;
    const current = generation.current;
    let mounted = true;
    const restore = async () => {
      try {
        const account =
          instance.getActiveAccount() || instance.getAllAccounts()[0];
        if (account && isSSOConfigured) {
          instance.setActiveAccount(account);
          const restoredUser = await getBackendUser();
          if (mounted && current === generation.current) setUser(restoredUser);
        }
      } catch (error) {
        if (mounted) {
          setUser(null);
          setAuthError(loginError(error));
        }
      } finally {
        if (mounted) {
          restored.current = true;
          setLoading(false);
        }
      }
    };
    void restore();
    return () => {
      mounted = false;
    };
  }, [instance, inProgress]);

  const loginWithSSO = useCallback(async () => {
    if (pending.current || inProgress !== InteractionStatus.None) return;
    if (!isSSOConfigured) {
      setAuthError(i18n.t('auth.ssoNotConfigured'));
      return;
    }
    pending.current = true;
    setLoading(true);
    setAuthError(null);
    setUser(null);
    queryClient.clear();
    const current = ++generation.current;
    try {
      const response = await instance.loginPopup(loginRequest);
      if (!response.account || !response.accessToken)
        throw new Error('Missing Microsoft API token');
      instance.setActiveAccount(response.account);
      const backendUser = await getBackendUser();
      if (generation.current === current) setUser(backendUser);
    } catch (error) {
      setUser(null);
      setAuthError(loginError(error));
    } finally {
      pending.current = false;
      setLoading(false);
    }
  }, [instance, inProgress, queryClient]);

  const logout = useCallback(async () => {
    generation.current++;
    setUser(null);
    setAuthError(null);
    queryClient.clear();
    localStorage.removeItem('medaca_jwt_token');
    const account = instance.getActiveAccount() || instance.getAllAccounts()[0];
    void apiClient.post('/auth/logout').catch(() => {});
    if (account && inProgress === InteractionStatus.None) {
      setLoading(true);
      try {
        await instance.logoutPopup({
          account,
          postLogoutRedirectUri: window.location.origin + '/login',
          mainWindowRedirectUri: window.location.origin + '/login',
        });
      } catch {
        await instance.clearCache({ account });
      } finally {
        instance.setActiveAccount(null);
        setLoading(false);
      }
    }
  }, [instance, inProgress, queryClient]);

  const hasPermission = useCallback(
    (permission: Permission) => Boolean(user?.permissions.includes(permission)),
    [user],
  );
  const canView = useCallback(
    (module: 'doctors' | 'facilities' | 'biological_data') =>
      hasPermission(`${module}:view`),
    [hasPermission],
  );
  const canExport = useCallback(
    (module: 'doctors' | 'facilities' | 'biological_data') =>
      hasPermission(`${module}:export`),
    [hasPermission],
  );
  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading: loading || inProgress !== InteractionStatus.None,
      authError,
      hasPermission,
      canView,
      canExport,
      loginWithSSO,
      logout,
      clearError,
    }),
    [
      user,
      loading,
      inProgress,
      authError,
      hasPermission,
      canView,
      canExport,
      loginWithSSO,
      logout,
      clearError,
    ],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
