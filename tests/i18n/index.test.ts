import { beforeEach, describe, expect, it } from 'vitest';
import {
  getPreferredLanguage,
  setPreferredLanguage,
  initializeI18n,
  LANGUAGE_STORAGE_KEY,
  i18n,
} from '@/i18n';

describe('i18n module', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('reads stored language from localStorage or defaults to ja/en', () => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, 'en');
    expect(getPreferredLanguage()).toBe('en');

    localStorage.setItem(LANGUAGE_STORAGE_KEY, 'ja');
    expect(getPreferredLanguage()).toBe('ja');

    localStorage.removeItem(LANGUAGE_STORAGE_KEY);
    expect(['en', 'ja']).toContain(getPreferredLanguage());
  });

  it('setPreferredLanguage updates i18n language, saves to localStorage, and updates document', async () => {
    await setPreferredLanguage('ja');
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('ja');
    expect(document.documentElement.lang).toBe('ja');
    expect(i18n.language).toBe('ja');

    await setPreferredLanguage('en');
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(i18n.language).toBe('en');
  });

  it('initializeI18n sets document title and document language', async () => {
    await initializeI18n('en');
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBeTruthy();
  });
});
