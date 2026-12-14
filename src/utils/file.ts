/**
 * Triggers browser file download from a Blob object.
 */
export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export type ExportModule = 'doctors' | 'facilities' | 'biological-data';

/**
 * Generates localized CSV/Excel export filename based on module, selection mode, language, and date.
 */
export function getExportFilename(
  moduleName: ExportModule,
  type: 'selected' | 'all',
  lang: 'en' | 'ja' = 'en',
  format: 'csv' | 'xlsx' = 'csv',
  date: Date = new Date(),
): string {
  const dateStr = date.toISOString().slice(0, 10);
  const ext = format === 'xlsx' ? 'xlsx' : 'csv';

  const MODULE_MAP: Record<
    ExportModule,
    {
      en: { selected: string; all: string };
      ja: { selected: string; all: string };
    }
  > = {
    doctors: {
      en: {
        selected: `doctors_selected_export_${dateStr}.${ext}`,
        all: `doctors_all_export_${dateStr}.${ext}`,
      },
      ja: {
        selected: `医師選択データ出力_${dateStr}.${ext}`,
        all: `医師全件データ出力_${dateStr}.${ext}`,
      },
    },
    facilities: {
      en: {
        selected: `facilities_selected_export_${dateStr}.${ext}`,
        all: `facilities_all_export_${dateStr}.${ext}`,
      },
      ja: {
        selected: `施設選択データ出力_${dateStr}.${ext}`,
        all: `施設全件データ出力_${dateStr}.${ext}`,
      },
    },
    'biological-data': {
      en: {
        selected: `biological_data_selected_export_${dateStr}.${ext}`,
        all: `biological_data_all_export_${dateStr}.${ext}`,
      },
      ja: {
        selected: `生物学的製剤選択データ出力_${dateStr}.${ext}`,
        all: `生物学的製剤全件データ出力_${dateStr}.${ext}`,
      },
    },
  };

  const moduleConfig = MODULE_MAP[moduleName] || MODULE_MAP.doctors;
  const langConfig = moduleConfig[lang] || moduleConfig.en;
  return langConfig[type];
}
