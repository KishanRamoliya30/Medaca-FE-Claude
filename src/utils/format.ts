/**
 * Checks if a given usage category string represents Clinical (in English or Japanese).
 */
export function isClinicalCategory(category?: string): boolean {
  if (!category) return false;
  const lower = category.toLowerCase();
  return lower === 'clinical' || category === '臨床';
}

/**
 * Formats a price as a currency string for the given locale (e.g. "$10.99").
 */
export function formatPrice(
  value: number,
  locale: string,
  currency = 'USD',
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(value);
}
