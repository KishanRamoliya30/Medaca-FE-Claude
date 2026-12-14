import { it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse, delay } from 'msw';
import { Routes, Route } from 'react-router';
import { DoctorDetailPage } from '@/pages/DoctorDetailPage';
import { renderApp } from '../helpers/render';
import { server } from '../mocks/server';
import { detail } from '../fixtures/doctors';

function renderPage(path = '/detail/A') {
  return renderApp(
    <Routes>
      <Route path="/detail/:doctorCode" element={<DoctorDetailPage />} />
    </Routes>,
    path,
  );
}

it('shows loading, then detail with navigation', async () => {
  server.use(
    http.get('*/doctors/A', async () => {
      await delay(80);
      return HttpResponse.json({ data: detail });
    }),
  );
  renderPage();
  expect(
    screen.getByText('Loading doctor profile details...'),
  ).toBeInTheDocument();
  expect(
    (await screen.findAllByText(detail.doctorNameKanji)).length,
  ).toBeGreaterThan(0);
  expect(screen.getByRole('link', { name: /Back to/ })).toHaveAttribute('href');
});

it('renders populated academic societies, specialties, and employment history with present status', async () => {
  const populatedDetail = {
    ...detail,
    academicSocieties: [
      { code: 'SOC01', societyName: 'Japan Medical Association' },
    ],
    specialties: [{ code: 'SPEC01', specialtyName: 'Cardiology' }],
    employmentHistory: [
      {
        startDate: '2015-04',
        endDate: '2020-03',
        facilityName: 'Kyoto Hospital',
        department: 'Surgery',
        position: 'Director',
        location: 'Kyoto',
      },
      {
        startDate: '2020-04',
        endDate: '',
        facilityName: 'Tokyo Central',
        department: 'Internal',
        position: 'Head',
        location: 'Tokyo',
      },
    ],
  };

  server.use(
    http.get('*/doctors/A', () => HttpResponse.json({ data: populatedDetail })),
  );

  renderPage();

  expect(
    await screen.findByText('Japan Medical Association'),
  ).toBeInTheDocument();
  expect(screen.getByText('Cardiology')).toBeInTheDocument();
  expect(screen.getByText('Kyoto Hospital')).toBeInTheDocument();
  expect(screen.getByText('Tokyo Central')).toBeInTheDocument();
});

it.each([404, 500])(
  'shows errors for HTTP %i and supports retry',
  async (status) => {
    server.use(
      http.get('*/doctors/A', () => HttpResponse.json({}, { status })),
    );
    const user = userEvent.setup();
    renderPage();
    const retry = await screen.findByRole('button', { name: 'Retry' });
    expect(screen.getByText(/Unable to load/)).toBeInTheDocument();
    server.use(
      http.get('*/doctors/A', () => HttpResponse.json({ data: detail })),
    );
    await user.click(retry);
    expect(
      (await screen.findAllByText(detail.doctorNameKanji)).length,
    ).toBeGreaterThan(0);
  },
);

it('handles missing detail data', async () => {
  server.use(http.get('*/doctors/A', () => HttpResponse.json({ data: null })));
  renderPage();
  expect(
    await screen.findByRole('button', { name: 'Retry' }),
  ).toBeInTheDocument();
});
