import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { useAuth } from '@/features/auth/AuthContext';
import { renderApp } from '../../helpers/render';
import { authState } from '../../fixtures/auth';

vi.mock('@/features/auth/AuthContext', () => ({ useAuth: vi.fn() }));

describe('ProtectedRoute component', () => {
  it('renders children when user is authenticated and has required permission', () => {
    vi.mocked(useAuth).mockReturnValue(
      authState({
        isAuthenticated: true,
        hasPermission: (perm) => perm === 'doctors:view',
      }),
    );

    renderApp(
      <ProtectedRoute permission="doctors:view">
        <div data-testid="protected-content">Secret Content</div>
      </ProtectedRoute>,
    );

    expect(screen.getByTestId('protected-content')).toBeInTheDocument();
    expect(screen.queryByText(/Access Restricted/i)).not.toBeInTheDocument();
  });

  it('renders Access Restricted card when user lacks permission', () => {
    vi.mocked(useAuth).mockReturnValue(
      authState({
        isAuthenticated: true,
        hasPermission: () => false,
      }),
    );

    renderApp(
      <ProtectedRoute permission="doctors:view">
        <div data-testid="protected-content">Secret Content</div>
      </ProtectedRoute>,
    );

    expect(screen.queryByTestId('protected-content')).not.toBeInTheDocument();
    expect(screen.getByText(/Access Restricted/i)).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Return to function menu/i }),
    ).toHaveAttribute('href', '/');
  });

  it('renders Access Restricted card when user is not authenticated', () => {
    vi.mocked(useAuth).mockReturnValue(
      authState({
        isAuthenticated: false,
        hasPermission: () => false,
      }),
    );

    renderApp(
      <ProtectedRoute permission="doctors:view">
        <div data-testid="protected-content">Secret Content</div>
      </ProtectedRoute>,
    );

    expect(screen.queryByTestId('protected-content')).not.toBeInTheDocument();
    expect(screen.getByText(/Access Restricted/i)).toBeInTheDocument();
  });
});
