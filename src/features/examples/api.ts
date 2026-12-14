import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { apiClient } from '@/api/client';
import type { PaginatedResponse } from '@/types/api';
export interface Example {
  id: number;
  labelKey: string;
}
export function useExamples(
  page: number,
  pageSize: number,
  sort: 'asc' | 'desc',
) {
  return useQuery({
    queryKey: ['examples', page, pageSize, sort],
    queryFn: async ({ signal }) =>
      (
        await apiClient.get<PaginatedResponse<Example>>('/examples', {
          params: { page, pageSize, sort },
          signal,
        })
      ).data,
    placeholderData: keepPreviousData,
  });
}
