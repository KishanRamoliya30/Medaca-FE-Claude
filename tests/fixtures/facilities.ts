import type { FacilityListItem, FacilityDetail } from '@/types/facilities';
export const item = {
  facilityCode: 'F1',
  facilityName: 'Test Hospital',
  facilityNameKana: 'テスト',
  prefecture: 'Tokyo',
  postalCode: '100-0001',
  address: 'Test address',
  phoneNumber: '03-0000-0000',
  classification: 'General',
  beds: 0,
} satisfies FacilityListItem;
export const detail = {
  ...{
    facilityCode: 'F1',
    facilityNameKanji: 'Test Hospital',
    facilityNameKana: 'テスト',
    prefecture: 'Tokyo',
    postalCode: '100-0001',
    address: 'Test address',
    phoneNumber: '03-0000-0000',
    classification: 'General',
    beds: 0,
  },
} satisfies FacilityDetail;
export const response = {
  data: [item],
  pagination: { page: 1, pageSize: 10, totalCount: 1, totalPages: 1 },
  requestId: 'test-request',
};
