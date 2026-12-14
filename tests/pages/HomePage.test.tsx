import { beforeEach, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HomePage } from '@/pages/HomePage';
import { useAuth } from '@/features/auth/AuthContext';
import { renderApp } from '../helpers/render';
import { authState } from '../fixtures/auth';
vi.mock('@/features/auth/AuthContext', () => ({ useAuth: vi.fn() }));
beforeEach(() => vi.mocked(useAuth).mockReturnValue(authState()));
it('renders workspace navigation', () => {
  renderApp(<HomePage />);
  expect(
    screen.getByRole('heading', { name: 'Function Menu' }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: /Ultimarc Survey \(Doctors\)/ }),
  ).toHaveAttribute('href');
});
it('opens and cancels logout confirmation', async () => {
  const user = userEvent.setup();
  renderApp(<HomePage />);
  await user.click(screen.getByRole('button', { name: /Logout/ }));
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Cancel' }));
  await waitFor(() =>
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
  );
  expect(useAuth().logout).not.toHaveBeenCalled();
});
it('confirms logout', async () => {
  const user = userEvent.setup();
  renderApp(<HomePage />);
  await user.click(screen.getByRole('button', { name: /Logout/ }));
  await user.click(screen.getByRole('button', { name: 'Confirm sign out' }));
  expect(useAuth().logout).toHaveBeenCalledOnce();
});
