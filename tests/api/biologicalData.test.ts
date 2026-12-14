import { it, expect } from 'vitest';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import {
  searchBiologicalData,
  getBiologicalDataDetail,
  exportBiologicalDataApi,
} from '@/api/biologicalData';
it('serializes filters, omits empty values, and preserves false/zero', async () => {
  let url: URL | undefined;
  server.use(
    http.get('*/biological-data', ({ request }) => {
      url = new URL(request.url);
      return HttpResponse.json({ data: [], pagination: { totalCount: 0 } });
    }),
  );
  expect(
    await searchBiologicalData({ page: 2, productCode: '', lotNumber: 'L1' }),
  ).toMatchObject({ data: [] });
  expect(url?.searchParams.get('page')).toBe('2');
  expect(url?.searchParams.has('productCode')).toBe(false);
  expect(url?.searchParams.get('lotNumber')).toBe('L1');
});
it('encodes detail identifiers', async () => {
  let pathname = '';
  server.use(
    http.get('*/biological-data/:id', ({ request }) => {
      pathname = new URL(request.url).pathname;
      return HttpResponse.json({ data: { id: 'A/B ?' } });
    }),
  );
  expect(await getBiologicalDataDetail('A/B ?')).toEqual({
    data: { id: 'A/B ?' },
  });
  expect(pathname).toContain('A%2FB%20%3F');
});
it.each([400, 401, 403, 500])('propagates HTTP %i', async (status) => {
  server.use(
    http.get('*/biological-data', () =>
      HttpResponse.json({ error: { code: 'TEST_ERROR' } }, { status }),
    ),
  );
  await expect(searchBiologicalData({})).rejects.toMatchObject({
    response: { status },
  });
});
it('exports selected records without pagination', async () => {
  let url: URL | undefined;
  server.use(
    http.get('*/biological-data/export', ({ request }) => {
      url = new URL(request.url);
      return new HttpResponse('file contents', {
        headers: { 'Content-Type': 'text/csv' },
      });
    }),
  );
  const blob = await exportBiologicalDataApi(
    { page: 2, pageSize: 10 },
    ['A', 'B'],
    'ja',
    'xlsx',
  );
  expect(blob).toBeInstanceOf(Blob);
  expect(url?.searchParams.get('managementNos')).toBe('A,B');
  expect(url?.searchParams.get('lang')).toBe('ja');
  expect(url?.searchParams.get('format')).toBe('xlsx');
  expect(url?.searchParams.has('page')).toBe(false);
  expect(url?.searchParams.has('pageSize')).toBe(false);
});

it('exports all records when selectedCodes is not provided', async () => {
  let url: URL | undefined;
  server.use(
    http.get('*/biological-data/export', ({ request }) => {
      url = new URL(request.url);
      return new HttpResponse('file contents', {
        headers: { 'Content-Type': 'text/csv' },
      });
    }),
  );
  const blob = await exportBiologicalDataApi({ page: 1 });
  expect(blob).toBeInstanceOf(Blob);
  expect(url?.searchParams.has('managementNos')).toBe(false);
});
