/**
 * City service for loading and managing city data
 * Handles city database access and default city configuration
 */

import type { City } from '../types/City';
import citiesData from '../data/cities.json';

// Default city IDs (New York, London, Tokyo)
const DEFAULT_CITY_IDS = ['new_york', 'london', 'tokyo'];

/**
 * Load all cities from the database
 * @returns Promise resolving to array of all cities
 */
export async function loadCities(): Promise<City[]> {
  // In a real application, this might be an async API call
  // For now, we're using a static import which is synchronous
  return Promise.resolve(citiesData as City[]);
}

/**
 * Get the 3 default cities (New York, London, Tokyo)
 * @returns Promise resolving to array of 3 default cities
 */
export async function getDefaultCities(): Promise<City[]> {
  const allCities = await loadCities();

  const defaultCities = DEFAULT_CITY_IDS
    .map(id => allCities.find(city => city.id === id))
    .filter((city): city is City => city !== undefined);

  if (defaultCities.length !== 3) {
    throw new Error('Default cities not found in database');
  }

  return defaultCities;
}

/**
 * Get a city by its ID
 * @param cityId - The city ID to look up
 * @returns Promise resolving to city or undefined if not found
 */
export async function getCityById(cityId: string): Promise<City | undefined> {
  const allCities = await loadCities();
  return allCities.find(city => city.id === cityId);
}

/**
 * Filter cities by search term (searches name and country)
 * @param searchTerm - The term to search for
 * @returns Promise resolving to filtered array of cities
 */
export async function filterCities(searchTerm: string): Promise<City[]> {
  const allCities = await loadCities();
  const lowerSearch = searchTerm.toLowerCase();

  return allCities.filter(city =>
    city.name.toLowerCase().includes(lowerSearch) ||
    city.country.toLowerCase().includes(lowerSearch)
  );
}

/**
 * Check if a city is already added to the collection
 * @param cityId - The city ID to check
 * @param addedCityIds - Array of already added city IDs
 * @returns True if city is already added
 */
export function isCityAlreadyAdded(cityId: string, addedCityIds: string[]): boolean {
  return addedCityIds.includes(cityId);
}
