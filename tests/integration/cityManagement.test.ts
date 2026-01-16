/**
 * Integration tests for city management (add/remove flow)
 *
 * Tests the full add → persist → remove cycle for custom cities.
 * These tests MUST FAIL initially (red state) before implementation begins.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { getCityById, filterCities, isCityAlreadyAdded } from '../../src/services/cityService';
import { saveCityIds, loadCityIds, clearCityIds } from '../../src/utils/storage';

describe('T043: city management integration', () => {
  beforeEach(() => {
    clearCityIds();
  });

  it('should complete full add → persist → load cycle', async () => {
    // Start with default cities
    const addedCityIds = ['new_york', 'london', 'tokyo'];

    // User adds Paris
    const paris = await getCityById('paris');
    expect(paris).toBeTruthy();

    // Check Paris is not already added
    expect(isCityAlreadyAdded('paris', addedCityIds)).toBe(false);

    // Add Paris to the list
    addedCityIds.push('paris');

    // Save to localStorage
    saveCityIds(addedCityIds);

    // Simulate page reload - load from localStorage
    const loaded = loadCityIds();
    expect(loaded).toEqual(['new_york', 'london', 'tokyo', 'paris']);

    // Verify we can get the city data
    const parisReloaded = await getCityById('paris');
    expect(parisReloaded?.name).toBe('Paris');
  });

  it('should handle remove flow', async () => {
    // Start with cities including Paris
    const addedCityIds = ['new_york', 'london', 'tokyo', 'paris'];
    saveCityIds(addedCityIds);

    // User removes Paris
    const updatedIds = addedCityIds.filter(id => id !== 'paris');
    saveCityIds(updatedIds);

    // Verify Paris is gone
    const loaded = loadCityIds();
    expect(loaded).toEqual(['new_york', 'london', 'tokyo']);
    expect(loaded).not.toContain('paris');
  });

  it('should prevent adding duplicate cities', async () => {
    const addedCityIds = ['new_york', 'london', 'tokyo'];

    // Try to add London again
    const isDuplicate = isCityAlreadyAdded('london', addedCityIds);
    expect(isDuplicate).toBe(true);

    // Should not add it
    if (!isDuplicate) {
      addedCityIds.push('london'); // This shouldn't happen
    }

    expect(addedCityIds.length).toBe(3);
  });

  it('should handle search and add flow', async () => {
    // User searches for cities
    const searchResults = await filterCities('paris');
    expect(searchResults.length).toBeGreaterThan(0);

    // User selects Paris from results
    const paris = searchResults.find(c => c.id === 'paris');
    expect(paris).toBeTruthy();

    // Add to collection
    const addedCityIds = ['new_york', 'london', 'tokyo'];
    addedCityIds.push(paris!.id);

    // Persist
    saveCityIds(addedCityIds);

    // Verify
    const loaded = loadCityIds();
    expect(loaded).toContain('paris');
  });

  it('should maintain default cities after reload', () => {
    // Default cities should always be present
    const defaultIds = ['new_york', 'london', 'tokyo'];

    // Add some custom cities
    const customIds = ['paris', 'berlin'];
    const allIds = [...defaultIds, ...customIds];

    saveCityIds(allIds);

    // Reload
    const loaded = loadCityIds();

    // All default cities should be there
    expect(loaded).toContain('new_york');
    expect(loaded).toContain('london');
    expect(loaded).toContain('tokyo');

    // Custom cities too
    expect(loaded).toContain('paris');
    expect(loaded).toContain('berlin');
  });
});
