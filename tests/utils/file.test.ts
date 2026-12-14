import { it, expect, vi } from 'vitest';
import { downloadBlob, getExportFilename } from '@/utils/file';
it.each(['doctors', 'facilities', 'biological-data'] as const)(
  'names %s exports by language, date and format',
  (module) => {
    const date = new Date('2026-10-01T00:00:00Z');
    expect(getExportFilename(module, 'selected', 'en', 'csv', date)).toBe(
      module.replace('-', '_') + '_selected_export_2026-10-01.csv',
    );
    expect(getExportFilename(module, 'all', 'ja', 'xlsx', date)).toMatch(
      /全件データ出力_2026-10-01.xlsx$/,
    );
  },
);
it('downloads and releases its object URL without navigating', () => {
  const create = vi.fn().mockReturnValue('blob:test');
  const revoke = vi.fn();
  vi.stubGlobal(
    'URL',
    class extends URL {
      static createObjectURL = create;
      static revokeObjectURL = revoke;
    },
  );
  const click = vi
    .spyOn(HTMLAnchorElement.prototype, 'click')
    .mockImplementation(function (this: HTMLAnchorElement) {
      expect(this.download).toBe('test.csv');
      expect(this.href).toBe('blob:test');
    });
  const blob = new Blob(['test']);
  downloadBlob(blob, 'test.csv');
  expect(create).toHaveBeenCalledWith(blob);
  expect(click).toHaveBeenCalledOnce();
  expect(revoke).toHaveBeenCalledWith('blob:test');
  expect(document.querySelector('a')).toBeNull();
});

it('falls back to doctors module and english when unknown module or language is passed', () => {
  const filename = getExportFilename(
    'unknown' as unknown as 'doctors',
    'all',
    'fr' as unknown as 'en',
  );
  expect(filename).toContain('doctors_all_export');
});
