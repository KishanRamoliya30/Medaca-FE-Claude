import { beforeEach, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Routes, Route } from 'react-router';
import { LoginPage } from '@/pages/LoginPage';
import { useAuth } from '@/features/auth/AuthContext';
import { renderApp } from '../helpers/render';
import { authState } from '../fixtures/auth';
vi.mock('@/features/auth/AuthContext', () => ({ useAuth: vi.fn() }));
beforeEach(() =>
  vi
    .mocked(useAuth)
    .mockReturnValue(authState({ isAuthenticated: false, user: null })),
);
it('starts SSO from the sign-in button', async () => {
  const user = userEvent.setup();
  renderApp(<LoginPage />);
  await user.click(
    screen.getByRole('button', { name: 'Sign in with Microsoft SSO' }),
  );
  expect(useAuth().loginWithSSO).toHaveBeenCalledOnce();
});
it('disables sign-in during loading', () => {
  vi.mocked(useAuth).mockReturnValue(
    authState({ isAuthenticated: false, isLoading: true }),
  );
  renderApp(<LoginPage />);
  expect(
    screen.getByRole('button', { name: 'Connecting to Microsoft SSO...' }),
  ).toBeDisabled();
});
it('shows and dismisses an authentication error', async () => {
  vi.mocked(useAuth).mockReturnValue(
    authState({ isAuthenticated: false, authError: 'SSO failed' }),
  );
  const user = userEvent.setup();
  renderApp(<LoginPage />);
  expect(screen.getByRole('alert')).toHaveTextContent('SSO failed');
  await user.click(screen.getByRole('button', { name: 'Close' }));
  expect(useAuth().clearError).toHaveBeenCalled();
});
it('redirects an authenticated user to the menu', async () => {
  vi.mocked(useAuth).mockReturnValue(authState());
  renderApp(
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<p>Menu destination</p>} />
    </Routes>,
    '/login',
  );
  expect(await screen.findByText('Menu destination')).toBeInTheDocument();
});
