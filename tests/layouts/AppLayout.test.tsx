import { beforeEach, describe, expect, it, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AppLayout } from '@/layouts/AppLayout';
import { useAuth } from '@/features/auth/AuthContext';
import * as i18nModule from '@/i18n';
import { renderApp } from '../helpers/render';
import { authState, user } from '../fixtures/auth';

vi.mock('@/features/auth/AuthContext', () => ({ useAuth: vi.fn() }));

describe('AppLayout', () => {
  beforeEach(() => {
    vi.mocked(useAuth).mockReturnValue(
      authState({
        isAuthenticated: true,
        user,
        canView: (module: string) =>
          module === 'doctors' || module === 'facilities',
      }),
    );
  });

  it('renders application header brand, skip link, and language switcher', () => {
    renderApp(<AppLayout />);

    expect(
      screen.getByRole('link', { name: /Skip to content/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Medaca/i })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Switch to/i }),
    ).toBeInTheDocument();
  });

  it('displays user initials and name in account trigger when authenticated', () => {
    renderApp(<AppLayout />);

    const trigger = screen.getByRole('button', {
      name: new RegExp(user.name, 'i'),
    });
    expect(trigger).toBeInTheDocument();
    expect(trigger).toHaveTextContent(user.name);
  });

  it('opens account menu and shows user details and workspace options permitted by canView', async () => {
    const userEventSetup = userEvent.setup();
    renderApp(<AppLayout />);

    const trigger = screen.getByRole('button', {
      name: new RegExp(user.name, 'i'),
    });
    await userEventSetup.click(trigger);

    expect(screen.getByText(user.email)).toBeInTheDocument();
    expect(screen.getAllByText(/Administrator/i).length).toBeGreaterThan(0);

    const workspacesItem = screen.getByRole('menuitem', {
      name: /Workspaces/i,
    });
    await userEventSetup.click(workspacesItem);

    // Permitted by canView: 'doctors' and 'facilities'
    expect(
      screen.getByRole('menuitem', { name: /Doctors/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: /Facilities/i }),
    ).toBeInTheDocument();
    // Not permitted: 'biological_data'
    expect(
      screen.queryByRole('menuitem', { name: /Biological Data/i }),
    ).not.toBeInTheDocument();
  });

  it('triggers language toggle when clicking language switch button and toggles between ja and en', async () => {
    const userEventSetup = userEvent.setup();
    const setLanguageSpy = vi
      .spyOn(i18nModule, 'setPreferredLanguage')
      .mockResolvedValue(undefined);

    const { unmount } = renderApp(<AppLayout />);

    const langBtn = screen.getByRole('button', { name: /Switch to/i });
    await userEventSetup.click(langBtn);

    expect(setLanguageSpy).toHaveBeenCalledWith('ja');

    unmount();
    await i18nModule.initializeI18n('ja');
    renderApp(<AppLayout />);

    const jaLangBtn = screen.getByRole('button', {
      name: /Switch to English|英語に切り替え/i,
    });
    await userEventSetup.click(jaLangBtn);
    expect(setLanguageSpy).toHaveBeenCalledWith('en');

    await i18nModule.initializeI18n('en');
    setLanguageSpy.mockRestore();
  });

  it('opens logout confirmation dialog, handles cancel, and handles confirm', async () => {
    const userEventSetup = userEvent.setup();
    const logoutMock = vi.fn().mockResolvedValue(undefined);

    vi.mocked(useAuth).mockReturnValue(
      authState({
        isAuthenticated: true,
        user,
        logout: logoutMock,
      }),
    );

    renderApp(<AppLayout />);

    const trigger = screen.getByRole('button', {
      name: new RegExp(user.name, 'i'),
    });
    await userEventSetup.click(trigger);

    const signOutBtn = screen.getByRole('menuitem', { name: /Sign Out/i });
    await userEventSetup.click(signOutBtn);

    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Cancel logout
    const cancelBtn = screen.getByRole('button', { name: /Cancel/i });
    await userEventSetup.click(cancelBtn);

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(logoutMock).not.toHaveBeenCalled();

    // Reopen and confirm
    await userEventSetup.click(trigger);
    await userEventSetup.click(
      screen.getByRole('menuitem', { name: /Sign Out/i }),
    );
    const confirmBtn = screen.getByRole('button', {
      name: /Confirm sign out/i,
    });
    await userEventSetup.click(confirmBtn);

    expect(logoutMock).toHaveBeenCalledTimes(1);
  });
});
