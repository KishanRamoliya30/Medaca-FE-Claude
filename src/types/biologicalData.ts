export interface BiologicalDataItem {
  id?: string;
  inputType: string;
  inputDate: string;
  managementNo: string;
  notificationDate: string;
  productCode: string;
  division: string;
  divisionName: string;
  testItemCode: string;
  lotNumber: string;
  processing: string;
  testCategory: string;
  janProductCode?: string;
  unifiedProductCode?: string;
  productName: string;
  importCode: string;
  importSource: string;
  lotCount: number;
  quantity: number;
}

export interface BiologicalDataDetail extends BiologicalDataItem {
  manufacturer?: string;
  lotStatus?: string;
  processingStatus?: string;
  productType?: string;
  inspectionResult?: string;
  remarks?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface BiologicalDataSearchFilters {
  productCode?: string;
  lotNumber?: string;
  manufacturer?: string;
  manufacturerCode?: string;
  manufacturerName?: string;
  testCategory?: string;
  lotStatus?: string;
  processingStatus?: string;
  processingStatusFrom?: string;
  processingStatusTo?: string;
  productType?: string;
  inputType?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  pageSize?: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

export interface BiologicalDataSearchResponse {
  data: BiologicalDataItem[];
  pagination: {
    page: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
  };
  requestId: string;
}

export interface BiologicalDataDetailResponse {
  data: BiologicalDataDetail;
  requestId: string;
}
