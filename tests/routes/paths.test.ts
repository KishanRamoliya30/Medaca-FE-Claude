import { describe, expect, it } from 'vitest';
import {
  ROUTES,
  getDoctorDetailPath,
  getFacilityDetailPath,
} from '@/routes/paths';

describe('paths module', () => {
  it('exports valid application route constants', () => {
    expect(ROUTES.menu).toBe('/');
    expect(ROUTES.login).toBe('/login');
    expect(ROUTES.doctorsSurvey).toBe('/ultimarc-survey/doctors');
    expect(ROUTES.facilitiesSurvey).toBe('/ultimarc-survey/facilities');
    expect(ROUTES.biologicalData).toBe('/biological-data-reference');
    expect(ROUTES.homeServices).toBe('/home-services');
  });

  it('encodes URI components in doctor detail path', () => {
    expect(getDoctorDetailPath('DOC123')).toBe(
      '/ultimarc-survey/doctors/DOC123',
    );
    expect(getDoctorDetailPath('DOC/123')).toBe(
      '/ultimarc-survey/doctors/DOC%2F123',
    );
    expect(getDoctorDetailPath('医師 01')).toBe(
      '/ultimarc-survey/doctors/%E5%8C%BB%E5%B8%AB%2001',
    );
  });

  it('encodes URI components in facility detail path', () => {
    expect(getFacilityDetailPath('FAC456')).toBe(
      '/ultimarc-survey/facilities/FAC456',
    );
    expect(getFacilityDetailPath('FAC?&123')).toBe(
      '/ultimarc-survey/facilities/FAC%3F%26123',
    );
    expect(getFacilityDetailPath('病院 東京')).toBe(
      '/ultimarc-survey/facilities/%E7%97%85%E9%99%A2%20%E6%9D%B1%E4%BA%AC',
    );
  });
});
