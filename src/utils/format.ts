/**
 * Checks if a given usage category string represents Clinical (in English or Japanese).
 */
export function isClinicalCategory(category?: string): boolean {
  if (!category) return false;
  const lower = category.toLowerCase();
  return lower === 'clinical' || category === '臨床';
}
