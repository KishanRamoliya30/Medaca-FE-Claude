import { it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { useAuth } from '@/features/auth/AuthContext';
import { renderApp } from '../helpers/render';
import { authState } from '../fixtures/auth';
vi.mock('@/features/auth/AuthContext', () => ({ useAuth: vi.fn() }));
it.each([true, false])(
  'offers a suitable return route when authenticated=%s',
  (isAuthenticated) => {
    vi.mocked(useAuth).mockReturnValue(authState({ isAuthenticated }));
    renderApp(<NotFoundPage />);
    expect(
      screen.getByRole('heading', { name: 'Page Not Found' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute(
      'href',
      isAuthenticated ? '/' : '/login',
    );
  },
);
