import type {
  BiologicalDataItem,
  BiologicalDataDetail,
} from '@/types/biologicalData';
export const item = {
  id: 'B1',
  inputType: 'New',
  inputDate: '2026-01-01',
  managementNo: 'B1',
  notificationDate: '2026-01-02',
  productCode: 'P1',
  division: 'A',
  divisionName: 'Test lab',
  testItemCode: 'T1',
  lotNumber: 'L1',
  processing: 'Done',
  testCategory: 'Test',
  productName: 'Test product',
  importCode: 'I1',
  importSource: 'Test source',
  lotCount: 0,
  quantity: 0,
} satisfies BiologicalDataItem;
export const detail = {
  ...{
    id: 'B1',
    inputType: 'New',
    inputDate: '2026-01-01',
    managementNo: 'B1',
    notificationDate: '2026-01-02',
    productCode: 'P1',
    division: 'A',
    divisionName: 'Test lab',
    testItemCode: 'T1',
    lotNumber: 'L1',
    processing: 'Done',
    testCategory: 'Test',
    productName: 'Test product',
    importCode: 'I1',
    importSource: 'Test source',
    lotCount: 0,
    quantity: 0,
  },
} satisfies BiologicalDataDetail;
export const response = {
  data: [item],
  pagination: { page: 1, pageSize: 10, totalCount: 1, totalPages: 1 },
  requestId: 'test-request',
};
