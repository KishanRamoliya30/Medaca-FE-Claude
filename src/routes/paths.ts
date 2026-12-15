export const ROUTES = {
  menu: '/',
  login: '/login',
  doctorsSurvey: '/ultimarc-survey/doctors',
  doctorDetail: '/ultimarc-survey/doctors/:doctorCode',
  facilitiesSurvey: '/ultimarc-survey/facilities',
  facilityDetail: '/ultimarc-survey/facilities/:facilityCode',
  biologicalData: '/biological-data-reference',
  homeServices: '/home-services',
} as const;

export function getDoctorDetailPath(doctorCode: string): string {
  return `/ultimarc-survey/doctors/${encodeURIComponent(doctorCode)}`;
}

export function getFacilityDetailPath(facilityCode: string): string {
  return `/ultimarc-survey/facilities/${encodeURIComponent(facilityCode)}`;
}
