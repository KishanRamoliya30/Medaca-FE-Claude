import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import { DEFAULT_LANGUAGE } from '@/config/app';
import en from './locales/en/common.json';
import ja from './locales/ja/common.json';

export const LANGUAGE_STORAGE_KEY = 'medaca_language';
export function getPreferredLanguage(): 'en' | 'ja' {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'en' || saved === 'ja') return saved;
  } catch {
    /* Storage can be unavailable in restricted browser contexts. */
  }
  return DEFAULT_LANGUAGE;
}
export async function setPreferredLanguage(language: 'en' | 'ja') {
  await initializeI18n(language);
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    /* Keep the current session usable without persistent storage. */
  }
}

export const resources = { en: { translation: en }, ja: { translation: ja } };

if (!i18next.isInitialized) {
  void i18next.use(initReactI18next).init({
    resources,
    lng: getPreferredLanguage(),
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });
}

export const i18n = i18next;

export async function initializeI18n(
  language: 'en' | 'ja' = getPreferredLanguage(),
) {
  if (i18n.language !== language) {
    await i18n.changeLanguage(language);
  }
  document.documentElement.lang = language;
  document.title = i18n.t('app.title');
  return i18n;
}
