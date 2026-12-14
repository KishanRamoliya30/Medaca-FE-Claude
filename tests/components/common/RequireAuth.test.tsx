import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { Routes, Route } from 'react-router';
import { RequireAuth } from '@/components/common/RequireAuth';
import { useAuth } from '@/features/auth/AuthContext';
import { renderApp } from '../../helpers/render';
import { authState } from '../../fixtures/auth';

vi.mock('@/features/auth/AuthContext', () => ({ useAuth: vi.fn() }));

describe('RequireAuth component', () => {
  it('renders children when authenticated and not loading', () => {
    vi.mocked(useAuth).mockReturnValue(
      authState({
        isAuthenticated: true,
        isLoading: false,
      }),
    );

    renderApp(
      <RequireAuth>
        <div data-testid="authenticated-child">Protected App Content</div>
      </RequireAuth>,
    );

    expect(screen.getByTestId('authenticated-child')).toBeInTheDocument();
  });

  it('renders null when isLoading is true', () => {
    vi.mocked(useAuth).mockReturnValue(
      authState({
        isAuthenticated: false,
        isLoading: true,
      }),
    );

    const { container } = renderApp(
      <RequireAuth>
        <div data-testid="authenticated-child">Protected App Content</div>
      </RequireAuth>,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('redirects to login when unauthenticated', () => {
    vi.mocked(useAuth).mockReturnValue(
      authState({
        isAuthenticated: false,
        isLoading: false,
      }),
    );

    renderApp(
      <Routes>
        <Route
          path="/"
          element={
            <RequireAuth>
              <div data-testid="authenticated-child">Protected App Content</div>
            </RequireAuth>
          }
        />
        <Route
          path="/login"
          element={<div data-testid="login-page">Login Page</div>}
        />
      </Routes>,
      '/',
    );

    expect(screen.queryByTestId('authenticated-child')).not.toBeInTheDocument();
    expect(screen.getByTestId('login-page')).toBeInTheDocument();
  });
});
