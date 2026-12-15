import { beforeEach, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { AppRoutes } from '@/routes/AppRoutes';
import { useAuth } from '@/features/auth/AuthContext';
import { ROLE_PERMISSIONS, type UserRole } from '@/types/auth';
import { renderApp } from '../helpers/render';
import { authState, user } from '../fixtures/auth';
import { server } from '../mocks/server';
vi.mock('@/features/auth/AuthContext', () => ({ useAuth: vi.fn() }));
beforeEach(() =>
  server.use(
    http.get('*/doctors', () => HttpResponse.json({ data: [] })),
    http.get('*/facilities', () => HttpResponse.json({ data: [] })),
    http.get('*/biological-data', () => HttpResponse.json({ data: [] })),
  ),
);
it('redirects anonymous deep links to login', async () => {
  vi.mocked(useAuth).mockReturnValue(
    authState({ isAuthenticated: false, user: null }),
  );
  renderApp(<AppRoutes />, '/ultimarc-survey/doctors');
  expect(
    await screen.findByRole('button', { name: 'Sign in with Microsoft SSO' }),
  ).toBeInTheDocument();
});
it.each([
  [
    'SALES_REP',
    '/biological-data-reference',
    false,
    'Biological Data Search List',
  ],
  ['MEDICAL_AFFAIRS', '/ultimarc-survey/doctors', false, 'Doctor Search'],
  [
    'MEDICAL_AFFAIRS',
    '/biological-data-reference',
    true,
    'Biological Data Search List',
  ],
  ['HQ_MEMBER', '/ultimarc-survey/facilities', true, 'Facility Search'],
  ['ADMIN', '/ultimarc-survey/doctors', true, 'Doctor Search'],
] as const)(
  'enforces %s access to %s',
  async (role: UserRole, route, allowed, title) => {
    const permissions = ROLE_PERMISSIONS[role];
    vi.mocked(useAuth).mockReturnValue(
      authState({
        user: { ...user, role, permissions },
        hasPermission: (permission) => permissions.includes(permission),
        canView: (module) => permissions.includes(`${module}:view`),
        canExport: (module) => permissions.includes(`${module}:export`),
      }),
    );
    renderApp(<AppRoutes />, route);
    expect(
      await screen.findByRole('heading', {
        name: allowed ? title : 'Access Restricted',
      }),
    ).toBeInTheDocument();
    if (!allowed)
      expect(
        screen.queryByRole('heading', { name: title }),
      ).not.toBeInTheDocument();
  },
);
it('renders unknown route fallback', () => {
  vi.mocked(useAuth).mockReturnValue(authState());
  renderApp(<AppRoutes />, '/missing');
  expect(
    screen.getByRole('heading', { name: 'Page Not Found' }),
  ).toBeInTheDocument();
});
it('serves the public HomeCare page outside the Medaca layout', async () => {
  vi.mocked(useAuth).mockReturnValue(
    authState({ isAuthenticated: false, user: null }),
  );
  renderApp(<AppRoutes />, '/home-services');
  expect(
    await screen.findByRole('heading', {
      level: 1,
      name: 'Home services at your doorstep',
    }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole('button', { name: 'Sign in with Microsoft SSO' }),
  ).not.toBeInTheDocument();
  expect(screen.queryByText('Medical data management platform')).toBeNull();
});
