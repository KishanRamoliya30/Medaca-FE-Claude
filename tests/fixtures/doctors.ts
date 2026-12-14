import type { DoctorListItem, DoctorDetail } from '@/types/doctors';
export const item = {
  doctorCode: 'D1',
  doctorName: 'Test Doctor',
  doctorNameKana: 'テスト',
  affiliatedDepartment: 'Ward',
  clinicalDepartment: 'Medicine',
  position: 'Doctor',
  graduationUniversity: 'University',
  graduationYear: 2000,
  usageCategory: 'Clinical',
  isRetired: false,
} satisfies DoctorListItem;
export const detail = {
  ...{
    doctorCode: 'D1',
    doctorNameKanji: 'Test Doctor',
    doctorNameKana: 'テスト',
    gender: 'M',
    dateOfBirth: '1980-01-01',
    facilityName: 'Test Hospital',
    clinicalDepartment: 'Medicine',
    position: 'Doctor',
  },
  age: 46,
  academicSocieties: [],
  specialties: [],
  employmentHistory: [],
} satisfies DoctorDetail;
export const response = {
  data: [item],
  pagination: { page: 1, pageSize: 10, totalCount: 1, totalPages: 1 },
  requestId: 'test-request',
};
