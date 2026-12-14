import { it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse, delay } from 'msw';
import { Routes, Route } from 'react-router';
import { FacilityDetailPage } from '@/pages/FacilityDetailPage';
import { renderApp } from '../helpers/render';
import { server } from '../mocks/server';
import { detail } from '../fixtures/facilities';

function renderPage(path = '/detail/A') {
  return renderApp(
    <Routes>
      <Route path="/detail/:facilityCode" element={<FacilityDetailPage />} />
    </Routes>,
    path,
  );
}

it('shows loading, then detail with navigation', async () => {
  server.use(
    http.get('*/facilities/A', async () => {
      await delay(80);
      return HttpResponse.json({ data: detail });
    }),
  );
  renderPage();
  expect(screen.getByText('Loading facility details...')).toBeInTheDocument();
  expect(
    (await screen.findAllByText(detail.facilityNameKanji)).length,
  ).toBeGreaterThan(0);
  expect(screen.getByRole('link', { name: /Back to/ })).toHaveAttribute('href');
});

it('renders previous and next facility navigation when code starts with F', async () => {
  server.use(
    http.get('*/facilities/F005', () =>
      HttpResponse.json({ data: { ...detail, facilityCode: 'F005' } }),
    ),
  );
  renderPage('/detail/F005');
  expect(
    (await screen.findAllByText(detail.facilityNameKanji)).length,
  ).toBeGreaterThan(0);
  const links = screen.getAllByRole('link');
  const prevLink = links.find((l) => l.getAttribute('href')?.includes('F004'));
  const nextLink = links.find((l) => l.getAttribute('href')?.includes('F006'));
  expect(prevLink).toBeDefined();
  expect(nextLink).toBeDefined();
});

it.each([404, 500])(
  'shows errors for HTTP %i and supports retry',
  async (status) => {
    server.use(
      http.get('*/facilities/A', () => HttpResponse.json({}, { status })),
    );
    const user = userEvent.setup();
    renderPage();
    const retry = await screen.findByRole('button', { name: 'Retry' });
    expect(screen.getByText(/Unable to load/)).toBeInTheDocument();
    server.use(
      http.get('*/facilities/A', () => HttpResponse.json({ data: detail })),
    );
    await user.click(retry);
    expect(
      (await screen.findAllByText(detail.facilityNameKanji)).length,
    ).toBeGreaterThan(0);
  },
);

it('handles missing detail data', async () => {
  server.use(
    http.get('*/facilities/A', () => HttpResponse.json({ data: null })),
  );
  renderPage();
  expect(
    await screen.findByRole('button', { name: 'Retry' }),
  ).toBeInTheDocument();
});
