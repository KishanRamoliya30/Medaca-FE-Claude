import { beforeEach, it, expect, vi } from 'vitest';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { BiologicalDataSearchPage } from '@/pages/BiologicalDataSearchPage';
import { useAuth } from '@/features/auth/AuthContext';
import { downloadBlob } from '@/utils/file';
import { server } from '../mocks/server';
import { renderApp } from '../helpers/render';
import { authState } from '../fixtures/auth';
import { item, response } from '../fixtures/biologicalData';
vi.mock('@/features/auth/AuthContext', () => ({ useAuth: vi.fn() }));
vi.mock('@/utils/file', async (original) => ({
  ...(await original<typeof import('@/utils/file')>()),
  downloadBlob: vi.fn(),
}));
beforeEach(() => {
  vi.mocked(useAuth).mockReturnValue(authState());
  server.use(http.get('*/biological-data', () => HttpResponse.json(response)));
});
it('renders initial loading followed by results and menu navigation', async () => {
  server.use(
    http.get('*/biological-data', () => {
      return HttpResponse.json(response);
    }),
  );
  renderApp(<BiologicalDataSearchPage />);
  expect(
    screen.getAllByText('Loading biological records...').length,
  ).toBeGreaterThan(0);
  expect((await screen.findAllByText(item.productName)).length).toBeGreaterThan(
    0,
  );
  expect(screen.getByRole('link', { name: 'Menu' })).toHaveAttribute(
    'href',
    '/',
  );
});
it('renders empty results', async () => {
  server.use(
    http.get('*/biological-data', () =>
      HttpResponse.json({
        ...response,
        data: [],
        pagination: { ...response.pagination, totalCount: 0 },
      }),
    ),
  );
  renderApp(<BiologicalDataSearchPage />);
  expect(
    (await screen.findAllByText('No biological data records found.')).length,
  ).toBeGreaterThan(0);
});
it('preserves the current empty fallback on initial API failure', async () => {
  server.use(
    http.get('*/biological-data', () => HttpResponse.json({}, { status: 500 })),
  );
  renderApp(<BiologicalDataSearchPage />);
  expect(
    (await screen.findAllByText('No biological data records found.')).length,
  ).toBeGreaterThan(0);
});
it('submits filters and clears them', async () => {
  const requests: URL[] = [];
  server.use(
    http.get('*/biological-data', ({ request }) => {
      requests.push(new URL(request.url));
      return HttpResponse.json(response);
    }),
  );
  const user = userEvent.setup();
  renderApp(<BiologicalDataSearchPage />);
  await screen.findAllByText(item.productName);
  const input = screen.getByPlaceholderText('057-01 (Influenza vaccine)');
  const form = within(input.closest('form')!);
  const search = form.getByRole('button', { name: 'Search' });
  const clear = form.getByRole('button', { name: 'Clear' });
  // This flow verifies the submitted value, not individual keystrokes.
  await user.click(input);
  await user.paste('TEST');
  await user.click(search);
  await waitFor(() =>
    expect(requests.at(-1)?.searchParams.get('productCode')).toBe('TEST'),
  );
  await waitFor(() => expect(search).toBeEnabled());
  await user.click(clear);
  expect(input).toHaveValue('');
  await waitFor(() =>
    expect(requests.at(-1)?.searchParams.has('productCode')).toBe(false),
  );
  await waitFor(() => expect(search).toBeEnabled());
});
it('exports all records through the format menu', async () => {
  server.use(
    http.get('*/biological-data/export', () => new HttpResponse('csv-data')),
  );
  const user = userEvent.setup();
  renderApp(<BiologicalDataSearchPage />);
  await screen.findAllByText(item.productName);
  await user.click(screen.getByRole('button', { name: /Export All/ }));
  const menu = screen.getByRole('menu');
  await user.click(
    within(menu).getByRole('menuitem', { name: 'Export as CSV' }),
  );
  // Wait for the portaled menu to unmount before returning to the page.
  await waitFor(() => expect(menu).not.toBeInTheDocument());
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      expect.stringMatching(/\.csv$/),
    ),
  );
});
it('hides export actions without export permission', async () => {
  vi.mocked(useAuth).mockReturnValue(
    authState({ canExport: vi.fn().mockReturnValue(false) }),
  );
  renderApp(<BiologicalDataSearchPage />);
  await screen.findAllByText(item.productName);
  expect(
    screen.queryByRole('button', { name: /Export All/ }),
  ).not.toBeInTheDocument();
});
it('selects all visible records, exports the selection, and clears selection', async () => {
  let selected: string | null = null;
  server.use(
    http.get('*/biological-data/export', ({ request }) => {
      selected = new URL(request.url).searchParams.get('managementNos');
      return new HttpResponse('selected-data');
    }),
  );
  const user = userEvent.setup();
  renderApp(<BiologicalDataSearchPage />);
  await screen.findAllByText(item.productName);
  expect(
    screen.queryByText(/Export Selected/, { selector: 'button' }),
  ).not.toBeInTheDocument();
  // Scope checkbox queries to the results, avoiding full-page MUI style checks.
  const table = document.querySelector('table')!;
  const header = table.querySelector('thead')!;
  const rowCheckbox = within(table.querySelector('tbody')!).getByRole(
    'checkbox',
  );
  const checkbox = within(header).getByRole('checkbox');
  await user.click(checkbox);
  expect(checkbox).toBeChecked();
  expect(rowCheckbox).toBeChecked();
  const selectedExport = screen.getByText('Export Selected (1)', {
    selector: 'button',
  });
  expect(selectedExport).toHaveAccessibleName('Export Selected (1)');
  await user.click(selectedExport);
  const menu = screen.getByRole('menu');
  await user.click(
    within(menu).getByRole('menuitem', { name: 'Export as Excel' }),
  );
  // Wait for the portaled menu to unmount before returning to the page.
  await waitFor(() => expect(menu).not.toBeInTheDocument());
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      expect.stringMatching(/\.xlsx$/),
    ),
  );
  expect(selected).toBe(item.managementNo);
  await waitFor(() => expect(selectedExport).toBeEnabled());
  await user.click(checkbox);
  expect(checkbox).not.toBeChecked();
  expect(rowCheckbox).not.toBeChecked();
  expect(selectedExport).not.toBeInTheDocument();
  expect(
    screen.queryByText(/Export Selected/, { selector: 'button' }),
  ).not.toBeInTheDocument();
});
it('requests the next page', async () => {
  const urls: URL[] = [];
  server.use(
    http.get('*/biological-data', ({ request }) => {
      urls.push(new URL(request.url));
      return HttpResponse.json({
        ...response,
        pagination: { ...response.pagination, totalPages: 2, totalCount: 11 },
      });
    }),
  );
  const user = userEvent.setup();
  renderApp(<BiologicalDataSearchPage />);
  await screen.findAllByText(item.productName);
  const search = screen.getByRole('button', { name: 'Search' });
  const next = screen.getByRole('button', { name: 'Next Page' });
  await user.click(next);
  await waitFor(() => expect(urls.at(-1)?.searchParams.get('page')).toBe('2'));
  await waitFor(() => expect(search).toBeEnabled());
  expect(next).toBeDisabled();
});
it('recovers export controls after an API failure', async () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  server.use(
    http.get('*/biological-data/export', () =>
      HttpResponse.json({}, { status: 500 }),
    ),
  );
  const user = userEvent.setup();
  renderApp(<BiologicalDataSearchPage />);
  await screen.findAllByText(item.productName);
  await user.click(screen.getByRole('button', { name: /Export All/ }));
  const menu = screen.getByRole('menu');
  await user.click(
    within(menu).getByRole('menuitem', { name: 'Export as CSV' }),
  );
  // Wait for the portaled menu to unmount before returning to the page.
  await waitFor(() => expect(menu).not.toBeInTheDocument());
  await waitFor(() => expect(log).toHaveBeenCalled());
  expect(downloadBlob).not.toHaveBeenCalled();
  expect(screen.getByRole('button', { name: /Export All/ })).toBeEnabled();
});

it('toggles individual row selection and updates page size', async () => {
  const urls: URL[] = [];
  server.use(
    http.get('*/biological-data', ({ request }) => {
      urls.push(new URL(request.url));
      return HttpResponse.json({
        ...response,
        pagination: { ...response.pagination, totalPages: 5, totalCount: 50 },
      });
    }),
  );
  const user = userEvent.setup();
  renderApp(<BiologicalDataSearchPage />);
  await screen.findAllByText(item.productName);

  const row = screen.getByRole('row', { name: new RegExp(item.productName) });
  const rowCheckbox = within(row).getByRole('checkbox');

  // Select individual row
  await user.click(rowCheckbox);
  expect(rowCheckbox).toBeChecked();

  // Deselect individual row
  await user.click(rowCheckbox);
  expect(rowCheckbox).not.toBeChecked();

  // Change page size
  const pageSizeSelect = screen.getAllByRole('combobox').pop()!;
  await user.click(pageSizeSelect);
  const option25 = await screen.findByRole('option', { name: '25' });
  await user.click(option25);

  await waitFor(() =>
    expect(urls.at(-1)?.searchParams.get('pageSize')).toBe('25'),
  );
});
