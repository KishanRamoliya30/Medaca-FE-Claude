export interface DoctorListItem {
  doctorCode: string;
  doctorName: string;
  doctorNameKana: string;
  affiliatedDepartment: string;
  clinicalDepartment: string;
  position: string;
  graduationUniversity: string;
  graduationYear: number;
  usageCategory: string;
  isRetired: boolean;
}

export interface AcademicSociety {
  code: string;
  societyName: string;
}

export interface DoctorSpecialty {
  code: string;
  specialtyName: string;
}

export interface EmploymentHistory {
  startDate: string;
  endDate: string | null;
  facilityName: string;
  department: string;
  position: string;
  location: string;
}

export interface DoctorDetail {
  doctorCode: string;
  doctorNameKanji: string;
  doctorNameKana: string;
  gender: string;
  dateOfBirth: string;
  age: number;
  facilityName: string;
  clinicalDepartment: string;
  position: string;
  academicSocieties: AcademicSociety[];
  specialties: DoctorSpecialty[];
  employmentHistory: EmploymentHistory[];
}

export interface DoctorSearchFilters {
  doctorCode?: string;
  doctorNameKanji?: string;
  doctorNameKana?: string;
  facilityCode?: string;
  facilityNameKanji?: string;
  facilityNameKana?: string;
  prefecture?: string;
  specialty?: string;
  clinicalDepartment?: string;
  position?: string;
  graduationUniversity?: string;
  includeRetired?: boolean;
  page?: number;
  pageSize?: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

export interface DoctorSearchResponse {
  data: DoctorListItem[];
  pagination: {
    page: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
  };
  requestId: string;
}

export interface DoctorDetailResponse {
  data: DoctorDetail;
  requestId: string;
}
