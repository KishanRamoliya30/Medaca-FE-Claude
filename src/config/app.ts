/** Language selection derived from environment variable (VITE_DEFAULT_LANGUAGE). */
export const DEFAULT_LANGUAGE: 'en' | 'ja' =
  (import.meta.env.VITE_DEFAULT_LANGUAGE as 'en' | 'ja') || 'en';
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1';
