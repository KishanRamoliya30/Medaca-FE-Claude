import { vi } from 'vitest';
import { ROLE_PERMISSIONS, type AuthUser } from '@/types/auth';
import type { useAuth } from '@/features/auth/AuthContext';
export const user: AuthUser = {
  id: 'test-user',
  name: 'Test User',
  email: 'test@example.test',
  role: 'ADMIN',
  permissions: [...ROLE_PERMISSIONS.ADMIN],
};
export function authState(
  overrides: Partial<ReturnType<typeof useAuth>> = {},
): ReturnType<typeof useAuth> {
  return {
    user,
    isAuthenticated: true,
    isLoading: false,
    authError: null,
    hasPermission: vi.fn().mockReturnValue(true),
    canView: vi.fn().mockReturnValue(true),
    canExport: vi.fn().mockReturnValue(true),
    loginWithSSO: vi.fn().mockResolvedValue(undefined),
    logout: vi.fn().mockResolvedValue(undefined),
    clearError: vi.fn(),
    ...overrides,
  };
}
