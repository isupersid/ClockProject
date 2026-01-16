/**
 * Unit tests for localStorage utilities
 *
 * Tests saving and loading city IDs from localStorage.
 * These tests MUST FAIL initially (red state) before implementation begins.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { saveCityIds, loadCityIds, clearCityIds } from '../../src/utils/storage';

describe('storage utilities', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    clearCityIds();
  });

  describe('T042: localStorage persistence', () => {
    it('should save city IDs to localStorage', () => {
      const cityIds = ['paris', 'berlin', 'sydney'];

      saveCityIds(cityIds);

      // Verify data was saved
      const stored = localStorage.getItem('world-clock-cities');
      expect(stored).toBeTruthy();
      expect(JSON.parse(stored!)).toEqual(cityIds);
    });

    it('should load city IDs from localStorage', () => {
      const cityIds = ['paris', 'berlin', 'sydney'];

      // Save first
      saveCityIds(cityIds);

      // Then load
      const loaded = loadCityIds();
      expect(loaded).toEqual(cityIds);
    });

    it('should return empty array when no data stored', () => {
      const loaded = loadCityIds();
      expect(loaded).toEqual([]);
    });

    it('should overwrite previous data when saving', () => {
      saveCityIds(['paris', 'berlin']);
      saveCityIds(['tokyo', 'sydney']);

      const loaded = loadCityIds();
      expect(loaded).toEqual(['tokyo', 'sydney']);
    });

    it('should clear all stored city IDs', () => {
      saveCityIds(['paris', 'berlin']);

      clearCityIds();

      const loaded = loadCityIds();
      expect(loaded).toEqual([]);
    });

    it('should handle corrupted data gracefully', () => {
      // Manually set invalid JSON
      localStorage.setItem('world-clock-cities', 'invalid-json{');

      const loaded = loadCityIds();
      expect(loaded).toEqual([]);
    });
  });
});
