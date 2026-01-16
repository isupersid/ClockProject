/**
 * Time service for handling timezone calculations and time formatting
 * Uses browser's native Intl.DateTimeFormat API for timezone conversions
 */

import type { TimeState } from '../types/TimeState';

/**
 * Get current time as Date object
 * @returns Current Date
 */
export function getCurrentTime(): Date {
  return new Date();
}

/**
 * Format time for a specific timezone using Intl.DateTimeFormat
 * @param date - The date to format
 * @param timezone - IANA timezone identifier (e.g., "America/New_York")
 * @returns Formatted time string
 */
export function formatTime(date: Date, timezone: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(date);
  } catch (error) {
    console.error(`Error formatting time for timezone ${timezone}:`, error);
    // Fallback to UTC time
    return date.toISOString().substr(11, 8);
  }
}

/**
 * Calculate what time it is in a specific timezone
 * @param date - The base date/time
 * @param timezone - IANA timezone identifier (e.g., "America/New_York")
 * @returns Date object representing the time in the specified timezone
 * @throws Error if timezone is invalid
 */
export function calculateTimezoneTime(date: Date, timezone: string): Date {
  try {
    // Use Intl.DateTimeFormat to get timezone offset
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });

    const parts = formatter.formatToParts(date);
    const partsMap: Record<string, string> = {};

    parts.forEach(part => {
      if (part.type !== 'literal') {
        partsMap[part.type] = part.value;
      }
    });

    // Create a new Date in the target timezone
    const year = parseInt(partsMap.year || '0');
    const month = parseInt(partsMap.month || '1') - 1; // Months are 0-indexed
    const day = parseInt(partsMap.day || '1');
    const hour = parseInt(partsMap.hour || '0');
    const minute = parseInt(partsMap.minute || '0');
    const second = parseInt(partsMap.second || '0');

    const result = new Date(year, month, day, hour, minute, second);

    // Validate the result is a valid date
    if (isNaN(result.getTime())) {
      throw new Error(`Invalid date result for timezone: ${timezone}`);
    }

    return result;
  } catch (error) {
    console.error(`Error calculating timezone time for ${timezone}:`, error);
    // Fallback to current time if timezone calculation fails
    return new Date(date);
  }
}

/**
 * Calculate adjusted time by applying an offset to a base time
 * @param baseTime - The base date/time to adjust
 * @param offsetMinutes - Offset in minutes (positive = future, negative = past)
 * @returns New Date object with offset applied
 */
export function calculateAdjustedTime(baseTime: Date, offsetMinutes: number): Date {
  const adjustedTime = new Date(baseTime);
  adjustedTime.setMinutes(adjustedTime.getMinutes() + offsetMinutes);
  return adjustedTime;
}

/**
 * Create a new TimeState in realtime mode
 * @returns TimeState object initialized to realtime mode
 */
export function createTimeState(): TimeState {
  return {
    mode: 'realtime',
    baseTime: new Date(),
    offset: 0
  };
}

/**
 * Switch TimeState to manual mode with a specific offset
 * @param _timeState - Current time state (unused, kept for API consistency)
 * @param offsetMinutes - Offset in minutes from current time
 * @returns New TimeState in manual mode
 */
export function setManualMode(_timeState: TimeState, offsetMinutes: number): TimeState {
  return {
    mode: 'manual',
    baseTime: new Date(),
    offset: offsetMinutes
  };
}

/**
 * Switch TimeState back to realtime mode
 * @returns New TimeState in realtime mode
 */
export function setRealtimeMode(): TimeState {
  return {
    mode: 'realtime',
    baseTime: new Date(),
    offset: 0
  };
}

/**
 * Increment the offset by 15 minutes
 * @param timeState - Current time state
 * @returns New TimeState with offset increased by 15 minutes
 */
export function incrementOffset(timeState: TimeState): TimeState {
  return {
    ...timeState,
    offset: timeState.offset + 15
  };
}

/**
 * Decrement the offset by 15 minutes
 * @param timeState - Current time state
 * @returns New TimeState with offset decreased by 15 minutes
 */
export function decrementOffset(timeState: TimeState): TimeState {
  return {
    ...timeState,
    offset: timeState.offset - 15
  };
}
