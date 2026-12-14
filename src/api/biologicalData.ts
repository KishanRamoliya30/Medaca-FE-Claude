import { apiClient } from './client';
import type {
  BiologicalDataDetailResponse,
  BiologicalDataSearchFilters,
  BiologicalDataSearchResponse,
} from '@/types/biologicalData';

export async function searchBiologicalData(
  filters: BiologicalDataSearchFilters,
): Promise<BiologicalDataSearchResponse> {
  const params: Record<string, string | number | boolean> = {};

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== '' && value !== null) {
      params[key] = value;
    }
  });

  const response = await apiClient.get<BiologicalDataSearchResponse>(
    '/biological-data',
    { params },
  );
  return response.data;
}

export async function getBiologicalDataDetail(
  managementNo: string,
): Promise<BiologicalDataDetailResponse> {
  const response = await apiClient.get<BiologicalDataDetailResponse>(
    `/biological-data/${encodeURIComponent(managementNo)}`,
  );
  return response.data;
}

export async function exportBiologicalDataApi(
  filters: BiologicalDataSearchFilters,
  selectedManagementNos?: string[],
  lang?: 'en' | 'ja',
  format: 'csv' | 'xlsx' = 'csv',
): Promise<Blob> {
  const params: Record<string, string | number | boolean> = {};

  Object.entries(filters).forEach(([key, value]) => {
    if (
      value !== undefined &&
      value !== '' &&
      value !== null &&
      key !== 'page' &&
      key !== 'pageSize'
    ) {
      params[key] = value;
    }
  });

  if (selectedManagementNos && selectedManagementNos.length > 0) {
    params.managementNos = selectedManagementNos.join(',');
  }

  if (lang) {
    params.lang = lang;
  }

  params.format = format;

  const response = await apiClient.get<Blob>('/biological-data/export', {
    params,
    responseType: 'blob',
  });
  return response.data;
}
