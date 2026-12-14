import { apiClient } from './client';
import type {
  FacilityDetailResponse,
  FacilitySearchFilters,
  FacilitySearchResponse,
} from '@/types/facilities';

export async function searchFacilities(
  filters: FacilitySearchFilters,
): Promise<FacilitySearchResponse> {
  const params: Record<string, string | number | boolean> = {};

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== '' && value !== null) {
      params[key] = value;
    }
  });

  const response = await apiClient.get<FacilitySearchResponse>('/facilities', {
    params,
  });
  return response.data;
}

export async function getFacilityDetail(
  facilityCode: string,
): Promise<FacilityDetailResponse> {
  const response = await apiClient.get<FacilityDetailResponse>(
    `/facilities/${encodeURIComponent(facilityCode)}`,
  );
  return response.data;
}

export async function exportFacilitiesApi(
  filters: FacilitySearchFilters,
  selectedCodes?: string[],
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

  if (selectedCodes && selectedCodes.length > 0) {
    params.facilityCodes = selectedCodes.join(',');
  }

  if (lang) {
    params.lang = lang;
  }

  params.format = format;

  const response = await apiClient.get<Blob>('/facilities/export', {
    params,
    responseType: 'blob',
  });
  return response.data;
}
