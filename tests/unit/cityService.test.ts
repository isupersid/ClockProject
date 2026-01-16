/**
 * Unit tests for cityService
 *
 * Tests city loading and default clock initialization functionality.
 * These tests MUST FAIL initially (red state) before implementation begins.
 */

import { describe, it, expect } from 'vitest';
import { loadCities, getDefaultCities, getCityById, filterCities, isCityAlreadyAdded } from '../../src/services/cityService';
import type { City } from '../../src/types/City';

describe('cityService', () => {
  describe('loadCities', () => {
    it('should load cities from cities.json', async () => {
      const cities = await loadCities();

      // Should return an array
      expect(Array.isArray(cities)).toBe(true);

      // Should contain at least 50 cities as per spec
      expect(cities.length).toBeGreaterThanOrEqual(50);
    });

    it('should load cities with required City interface properties', async () => {
      const cities = await loadCities();

      // Check that first city has all required properties
      const firstCity = cities[0];
      expect(firstCity).toBeDefined();
      expect(firstCity).toHaveProperty('id');
      expect(firstCity).toHaveProperty('name');
      expect(firstCity).toHaveProperty('timezone');
      expect(firstCity).toHaveProperty('utcOffset');
      expect(firstCity).toHaveProperty('country');

      // Verify property types
      if (firstCity) {
        expect(typeof firstCity.id).toBe('string');
        expect(typeof firstCity.name).toBe('string');
        expect(typeof firstCity.timezone).toBe('string');
        expect(typeof firstCity.utcOffset).toBe('string');
        expect(typeof firstCity.country).toBe('string');
      }
    });
  });

  describe('T028: default clock initialization', () => {
    it('should return 3 default cities', async () => {
      const defaultCities = await getDefaultCities();

      expect(Array.isArray(defaultCities)).toBe(true);
      expect(defaultCities.length).toBe(3);
    });

    it('should return New York, London, and Tokyo as default cities', async () => {
      const defaultCities = await getDefaultCities();

      const cityNames = defaultCities.map((city: City) => city.name);

      expect(cityNames).toContain('New York');
      expect(cityNames).toContain('London');
      expect(cityNames).toContain('Tokyo');
    });

    it('should return cities with correct timezone identifiers', async () => {
      const defaultCities = await getDefaultCities();

      // Find each city
      const newYork = defaultCities.find((c: City) => c.name === 'New York');
      const london = defaultCities.find((c: City) => c.name === 'London');
      const tokyo = defaultCities.find((c: City) => c.name === 'Tokyo');

      // Verify timezone identifiers
      expect(newYork?.timezone).toBe('America/New_York');
      expect(london?.timezone).toBe('Europe/London');
      expect(tokyo?.timezone).toBe('Asia/Tokyo');
    });

    it('should return cities with correct UTC offsets', async () => {
      const defaultCities = await getDefaultCities();

      const newYork = defaultCities.find((c: City) => c.name === 'New York');
      const london = defaultCities.find((c: City) => c.name === 'London');
      const tokyo = defaultCities.find((c: City) => c.name === 'Tokyo');

      // Verify UTC offsets include DST information where applicable
      expect(newYork?.utcOffset).toBe('UTC-5/UTC-4');
      expect(london?.utcOffset).toBe('UTC+0/UTC+1');
      expect(tokyo?.utcOffset).toBe('UTC+9');
    });
  });

  describe('getCityById', () => {
    it('should return city by ID', async () => {
      const city = await getCityById('new_york');

      expect(city).toBeTruthy();
      expect(city?.id).toBe('new_york');
      expect(city?.name).toBe('New York');
    });

    it('should return undefined for non-existent city ID', async () => {
      const city = await getCityById('nonexistent_city');

      expect(city).toBeUndefined();
    });

    it('should find cities case-sensitively', async () => {
      // IDs should be lowercase with underscores
      const lowerCase = await getCityById('new_york');
      expect(lowerCase).toBeTruthy();

      // Mixed case should not work
      const mixedCase = await getCityById('New_York');
      expect(mixedCase).toBeUndefined();
    });
  });

  describe('T041: duplicate prevention', () => {
    it('should filter cities by name', async () => {
      const filtered = await filterCities('paris');

      expect(filtered.length).toBeGreaterThan(0);
      const paris = filtered.find(c => c.name === 'Paris');
      expect(paris).toBeTruthy();
    });

    it('should filter cities by country', async () => {
      const filtered = await filterCities('france');

      expect(filtered.length).toBeGreaterThan(0);
      const paris = filtered.find(c => c.name === 'Paris');
      expect(paris).toBeTruthy();
    });

    it('should filter case-insensitively', async () => {
      const upperCase = await filterCities('PARIS');
      const lowerCase = await filterCities('paris');

      expect(upperCase.length).toBe(lowerCase.length);
    });

    it('should check if city is already added', () => {
      const addedCityIds = ['new_york', 'london', 'tokyo'];

      expect(isCityAlreadyAdded('new_york', addedCityIds)).toBe(true);
      expect(isCityAlreadyAdded('paris', addedCityIds)).toBe(false);
    });

    it('should return true for default cities', () => {
      const addedCityIds = ['new_york', 'london', 'tokyo'];

      expect(isCityAlreadyAdded('london', addedCityIds)).toBe(true);
    });
  });
});
