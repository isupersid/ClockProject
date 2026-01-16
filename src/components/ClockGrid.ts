/**
 * ClockGrid component - manages layout and rendering of multiple clocks
 */

import type { City } from '../types/City';
import { createClock, updateClockHands } from './Clock';

export class ClockGrid {
  private container: HTMLElement;
  private clocks: Map<string, { element: HTMLElement; city: City; isDefault: boolean }>;

  constructor(containerId: string) {
    const element = document.getElementById(containerId);
    if (!element) {
      throw new Error(`Container with id "${containerId}" not found`);
    }
    this.container = element;
    this.clocks = new Map();
  }

  /**
   * Add a clock to the grid
   * @param city - City to display
   * @param isDefault - Whether this is a default clock
   * @param onDelete - Optional callback when clock is deleted
   */
  addClock(city: City, isDefault: boolean, onDelete?: () => void): void {
    // Don't add if already exists
    if (this.clocks.has(city.id)) {
      return;
    }

    const clockElement = createClock({
      city,
      isDefault,
      onDelete: isDefault ? undefined : onDelete
    });

    this.container.appendChild(clockElement);
    this.clocks.set(city.id, { element: clockElement, city, isDefault });
  }

  /**
   * Remove a clock from the grid
   * @param cityId - ID of city to remove
   */
  removeClock(cityId: string): void {
    const clock = this.clocks.get(cityId);
    if (clock && !clock.isDefault) {
      this.container.removeChild(clock.element);
      this.clocks.delete(cityId);
    }
  }

  /**
   * Update all clocks to show current time
   * @param customTime - Optional custom time for manual mode
   */
  updateAllClocks(customTime?: Date): void {
    this.clocks.forEach(({ element, city }) => {
      updateClockHands(element, city, customTime);
    });
  }

  /**
   * Clear all clocks from the grid
   */
  clear(): void {
    this.container.innerHTML = '';
    this.clocks.clear();
  }

  /**
   * Get count of clocks in the grid
   */
  getClockCount(): number {
    return this.clocks.size;
  }

  /**
   * Check if a city is already displayed
   * @param cityId - City ID to check
   */
  hasClock(cityId: string): boolean {
    return this.clocks.has(cityId);
  }
}
