import { apiClient } from './client';
import type {
  DoctorDetailResponse,
  DoctorSearchFilters,
  DoctorSearchResponse,
} from '@/types/doctors';

export async function searchDoctors(
  filters: DoctorSearchFilters,
): Promise<DoctorSearchResponse> {
  const params: Record<string, string | number | boolean> = {};

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== '' && value !== null) {
      params[key] = value;
    }
  });

  const response = await apiClient.get<DoctorSearchResponse>('/doctors', {
    params,
  });
  return response.data;
}

export async function getDoctorDetail(
  doctorCode: string,
): Promise<DoctorDetailResponse> {
  const response = await apiClient.get<DoctorDetailResponse>(
    `/doctors/${encodeURIComponent(doctorCode)}`,
  );
  return response.data;
}

export async function exportDoctorsApi(
  filters: DoctorSearchFilters,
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
    params.doctorCodes = selectedCodes.join(',');
  }

  if (lang) {
    params.lang = lang;
  }

  params.format = format;

  const response = await apiClient.get<Blob>('/doctors/export', {
    params,
    responseType: 'blob',
  });
  return response.data;
}
