export interface FacilityListItem {
  facilityCode: string;
  facilityName: string;
  facilityNameKana: string;
  prefecture: string;
  postalCode: string;
  address: string;
  phoneNumber: string;
  classification: string;
  beds: number;
}

export interface FacilityDetail {
  facilityCode: string;
  facilityNameKanji: string;
  facilityNameKana: string;
  prefecture: string;
  postalCode: string;
  postalCodeUnknown?: boolean;
  address: string;
  addressKana?: string;
  addressEnglish?: string;
  phoneNumber: string;
  classification: string;
  beds: number;
  establishmentDate?: string;
  closureDate?: string | null;
  scheduledClosureDate?: string | null;
  closureCategory?: string;
  status?: string;
  unverified?: boolean;
  sourceFacilityCode?: string;
  affiliatedUniversityHospital?: string;
  facilityType?: string;
  buildingName?: string;
  schoolFaculty?: string;
  extension?: string;
  departmentCategory?: string;
  department?: string;
  universityDepartmentCode?: string;
  universityDepartmentName?: string;
  clinicalDepartments?: string[];
  inHouseFacilities?: string[];
  specializedTreatment?: Record<string, number>;
  insuranceCoverage?: string;
  memberRegistrationDate?: string;
  representativeCode?: string;
  representativeName?: string;
  representativeNameKana?: string;
  representativeDob?: string;
}

export interface FacilitySearchFilters {
  facilityCode?: string;
  facilityName?: string;
  facilityNameKanji?: string;
  facilityNameKana?: string;
  postalCode?: string;
  address?: string;
  prefecture?: string;
  phoneNumber?: string;
  classification?: string;
  minBeds?: number;
  maxBeds?: number;
  page?: number;
  pageSize?: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

export interface FacilitySearchResponse {
  data: FacilityListItem[];
  pagination: {
    page: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
  };
  requestId: string;
}

export interface FacilityDetailResponse {
  data: FacilityDetail;
  requestId: string;
}
