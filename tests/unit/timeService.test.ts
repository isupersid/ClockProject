/**
 * Unit tests for timeService
 *
 * Tests timezone calculations and time formatting functionality.
 * These tests MUST FAIL initially (red state) before implementation begins.
 */

import { describe, it, expect } from 'vitest';
import {
  getCurrentTime,
  formatTime,
  calculateTimezoneTime,
  calculateAdjustedTime,
  createTimeState,
  setManualMode,
  setRealtimeMode,
  incrementOffset,
  decrementOffset
} from '../../src/services/timeService';

describe('timeService', () => {
  describe('T027: timezone formatting', () => {
    it('should format time for New York timezone (America/New_York)', () => {
      // Create a fixed date: January 15, 2026, 12:00:00 UTC
      const fixedDate = new Date('2026-01-15T12:00:00Z');

      // Calculate time for New York (UTC-5 in winter)
      const nyTime = calculateTimezoneTime(fixedDate, 'America/New_York');

      // Expected time in New York: 7:00 AM (12:00 UTC - 5 hours)
      expect(nyTime.getHours()).toBe(7);
      expect(nyTime.getMinutes()).toBe(0);
    });

    it('should format time for London timezone (Europe/London)', () => {
      // Create a fixed date: January 15, 2026, 12:00:00 UTC
      const fixedDate = new Date('2026-01-15T12:00:00Z');

      // Calculate time for London (UTC+0 in winter)
      const londonTime = calculateTimezoneTime(fixedDate, 'Europe/London');

      // Expected time in London: 12:00 PM (12:00 UTC + 0 hours)
      expect(londonTime.getHours()).toBe(12);
      expect(londonTime.getMinutes()).toBe(0);
    });

    it('should format time for Tokyo timezone (Asia/Tokyo)', () => {
      // Create a fixed date: January 15, 2026, 12:00:00 UTC
      const fixedDate = new Date('2026-01-15T12:00:00Z');

      // Calculate time for Tokyo (UTC+9)
      const tokyoTime = calculateTimezoneTime(fixedDate, 'Asia/Tokyo');

      // Expected time in Tokyo: 9:00 PM (12:00 UTC + 9 hours)
      expect(tokyoTime.getHours()).toBe(21);
      expect(tokyoTime.getMinutes()).toBe(0);
    });

    it('should use Intl.DateTimeFormat for timezone conversion', () => {
      const fixedDate = new Date('2026-01-15T12:00:00Z');

      // Test that formatTime uses Intl.DateTimeFormat correctly
      const formatted = formatTime(fixedDate, 'America/New_York');

      // Should return a formatted time string
      expect(formatted).toBeTruthy();
      expect(typeof formatted).toBe('string');
    });

    it('should handle daylight saving time correctly', () => {
      // Create a date in summer: July 15, 2026, 12:00:00 UTC
      const summerDate = new Date('2026-07-15T12:00:00Z');

      // New York should be UTC-4 in summer (DST)
      const nySummerTime = calculateTimezoneTime(summerDate, 'America/New_York');

      // Expected time in New York: 8:00 AM (12:00 UTC - 4 hours)
      expect(nySummerTime.getHours()).toBe(8);
    });
  });

  describe('getCurrentTime', () => {
    it('should return current Date object', () => {
      const now = getCurrentTime();

      expect(now).toBeInstanceOf(Date);
      expect(now.getTime()).toBeGreaterThan(0);
    });

    it('should return a time close to Date.now()', () => {
      const before = Date.now();
      const current = getCurrentTime();
      const after = Date.now();

      expect(current.getTime()).toBeGreaterThanOrEqual(before);
      expect(current.getTime()).toBeLessThanOrEqual(after);
    });
  });

  describe('T060: offset calculations', () => {
    it('should calculate adjusted time with positive offset', () => {
      const baseTime = new Date('2026-01-15T12:00:00Z');
      const offsetMinutes = 45; // 45 minutes forward

      const adjusted = calculateAdjustedTime(baseTime, offsetMinutes);

      expect(adjusted.getUTCHours()).toBe(12);
      expect(adjusted.getUTCMinutes()).toBe(45);
    });

    it('should calculate adjusted time with negative offset', () => {
      const baseTime = new Date('2026-01-15T12:00:00Z');
      const offsetMinutes = -30; // 30 minutes backward

      const adjusted = calculateAdjustedTime(baseTime, offsetMinutes);

      expect(adjusted.getUTCHours()).toBe(11);
      expect(adjusted.getUTCMinutes()).toBe(30);
    });

    it('should handle zero offset', () => {
      const baseTime = new Date('2026-01-15T12:00:00Z');
      const offsetMinutes = 0;

      const adjusted = calculateAdjustedTime(baseTime, offsetMinutes);

      expect(adjusted.getTime()).toBe(baseTime.getTime());
    });

    it('should handle large offsets crossing days', () => {
      const baseTime = new Date('2026-01-15T23:00:00Z');
      const offsetMinutes = 120; // 2 hours forward (into next day)

      const adjusted = calculateAdjustedTime(baseTime, offsetMinutes);

      expect(adjusted.getUTCDate()).toBe(16); // Next day
      expect(adjusted.getUTCHours()).toBe(1);
      expect(adjusted.getUTCMinutes()).toBe(0);
    });
  });

  describe('T061: mode transitions', () => {
    it('should create TimeState in realtime mode', () => {
      const timeState = createTimeState();

      expect(timeState.mode).toBe('realtime');
      expect(timeState.offset).toBe(0);
    });

    it('should switch to manual mode with offset', () => {
      const timeState = createTimeState();
      const newState = setManualMode(timeState, 30);

      expect(newState.mode).toBe('manual');
      expect(newState.offset).toBe(30);
    });

    it('should switch back to realtime mode', () => {
      let timeState = createTimeState();
      timeState = setManualMode(timeState, 45);

      const resetState = setRealtimeMode();

      expect(resetState.mode).toBe('realtime');
      expect(resetState.offset).toBe(0);
    });

    it('should increment offset by 15 minutes', () => {
      let timeState = createTimeState();
      timeState = setManualMode(timeState, 30);

      const newState = incrementOffset(timeState);

      expect(newState.offset).toBe(45);
    });

    it('should decrement offset by 15 minutes', () => {
      let timeState = createTimeState();
      timeState = setManualMode(timeState, 30);

      const newState = decrementOffset(timeState);

      expect(newState.offset).toBe(15);
    });
  });
});
