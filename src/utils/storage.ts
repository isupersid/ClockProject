/**
 * localStorage utility functions for persisting user preferences
 * Stores only city IDs, not full clock state
 */

const STORAGE_KEY = 'world-clock-cities';

/**
 * Save array of city IDs to localStorage
 * @param cityIds - Array of city ID strings to persist
 */
export function saveCityIds(cityIds: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cityIds));
  } catch (error) {
    console.error('Failed to save city IDs to localStorage:', error);
  }
}

/**
 * Load array of city IDs from localStorage
 * @returns Array of city ID strings, or empty array if none saved
 */
export function loadCityIds(): string[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to load city IDs from localStorage:', error);
  }
  return [];
}

/**
 * Clear all stored city IDs from localStorage
 */
export function clearCityIds(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear city IDs from localStorage:', error);
  }
}
