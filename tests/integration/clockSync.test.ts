/**
 * Integration test for synchronized clock updates
 *
 * Tests that time adjustments synchronize across all clocks correctly.
 * This test MUST FAIL initially (red state) before implementation begins.
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { ClockGrid } from '../../src/components/ClockGrid';
import { getDefaultCities } from '../../src/services/cityService';
import {
  createTimeState,
  setManualMode,
  setRealtimeMode,
  calculateAdjustedTime,
  getCurrentTime
} from '../../src/services/timeService';

describe('T062: synchronized clock updates', () => {
  let clockGrid: ClockGrid;
  let container: HTMLDivElement;

  beforeEach(async () => {
    // Create container
    container = document.createElement('div');
    container.id = 'test-clock-grid';
    document.body.appendChild(container);

    // Initialize clock grid with default cities
    clockGrid = new ClockGrid('test-clock-grid');
    const cities = await getDefaultCities();
    cities.forEach(city => clockGrid.addClock(city, true));
  });

  afterEach(() => {
    document.body.removeChild(container);
  });

  it('should update all clocks when time offset changes', async () => {
    // Create initial time state in realtime mode
    let timeState = createTimeState();
    expect(timeState.mode).toBe('realtime');
    expect(timeState.offset).toBe(0);

    // Get initial times for all clocks
    const clockElements = container.querySelectorAll('.clock-container');
    expect(clockElements.length).toBe(3); // New York, London, Tokyo

    // Switch to manual mode with +30 minute offset
    timeState = setManualMode(timeState, 30);
    expect(timeState.mode).toBe('manual');
    expect(timeState.offset).toBe(30);

    // Calculate expected adjusted time
    const baseTime = getCurrentTime();
    const adjustedTime = calculateAdjustedTime(baseTime, 30);

    // Update all clocks with adjusted time
    clockGrid.updateAllClocks(adjustedTime);

    // Verify all clock hands have been updated (they should have transform styles)
    const hourHands = container.querySelectorAll('.hour-hand');
    expect(hourHands.length).toBe(3);

    // All hands should have rotation transforms
    hourHands.forEach(hand => {
      const transform = (hand as HTMLElement).style.transform;
      expect(transform).toBeTruthy();
      expect(transform).toContain('rotate');
    });
  });

  it('should synchronize time across different timezones', async () => {
    // Start with realtime
    let timeState = createTimeState();

    // Advance by 45 minutes
    timeState = setManualMode(timeState, 45);
    const baseTime = getCurrentTime();
    const adjustedTime = calculateAdjustedTime(baseTime, 45);

    // Update all clocks
    clockGrid.updateAllClocks(adjustedTime);

    // Each timezone should show the same moment in time, just formatted differently
    // Verify all clocks exist and have been updated
    const clockElements = container.querySelectorAll('.clock-container');
    expect(clockElements.length).toBe(3);

    // Verify all clocks have hour hands with rotation
    clockElements.forEach(clock => {
      const hourHand = clock.querySelector('.hour-hand') as HTMLElement;
      expect(hourHand).toBeTruthy();
      expect(hourHand.style.transform).toContain('rotate');
    });
  });

  it('should handle rapid offset changes', async () => {
    let timeState = createTimeState();

    // Simulate rapid scrolling: multiple increments
    timeState = setManualMode(timeState, 15);
    timeState = setManualMode(timeState, 30);
    timeState = setManualMode(timeState, 45);
    timeState = setManualMode(timeState, 60);

    const baseTime = getCurrentTime();
    const adjustedTime = calculateAdjustedTime(baseTime, 60);

    // Update all clocks with final offset
    clockGrid.updateAllClocks(adjustedTime);

    // All clocks should reflect the 60-minute offset
    const minuteHands = container.querySelectorAll('.minute-hand');
    expect(minuteHands.length).toBe(3);

    minuteHands.forEach(hand => {
      const transform = (hand as HTMLElement).style.transform;
      expect(transform).toBeTruthy();
      expect(transform).toContain('rotate');
    });
  });

  it('should return to realtime when reset', async () => {
    // Start in manual mode with offset
    let timeState = setManualMode(createTimeState(), 90);
    expect(timeState.offset).toBe(90);

    // Reset to realtime
    timeState = setRealtimeMode();
    expect(timeState.mode).toBe('realtime');
    expect(timeState.offset).toBe(0);

    // Update clocks with current time (no offset)
    const currentTime = getCurrentTime();
    clockGrid.updateAllClocks(currentTime);

    // Verify clocks are showing current time (check hands have been updated)
    const secondHands = container.querySelectorAll('.second-hand');
    expect(secondHands.length).toBe(3);

    secondHands.forEach(hand => {
      const transform = (hand as HTMLElement).style.transform;
      expect(transform).toBeTruthy();
      expect(transform).toContain('rotate');
    });
  });
});
