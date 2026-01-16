/**
 * Clock component - renders an analog clock for a specific city
 */

import type { City } from '../types/City';
import { calculateTimezoneTime, getCurrentTime } from '../services/timeService';

export interface ClockOptions {
  city: City;
  isDefault: boolean;
  onDelete?: () => void;
}

/**
 * Create and render an analog clock element
 * @param options - Clock configuration options
 * @returns HTMLElement containing the clock
 */
export function createClock(options: ClockOptions): HTMLElement {
  const { city, isDefault, onDelete } = options;

  // Create container
  const container = document.createElement('div');
  container.className = 'clock-container';
  container.dataset.cityId = city.id;
  container.setAttribute('role', 'region');
  container.setAttribute('aria-label', `Clock for ${city.name}, ${city.country}`);

  // Create city name header
  const cityName = document.createElement('div');
  cityName.className = 'clock-city-name';
  cityName.textContent = city.name;

  // Create delete button if not a default clock
  if (!isDefault && onDelete) {
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'clock-delete-btn';
    deleteBtn.textContent = '×';
    deleteBtn.title = `Remove ${city.name}`;
    deleteBtn.setAttribute('aria-label', `Remove ${city.name} clock`);
    deleteBtn.onclick = (e) => {
      e.stopPropagation();
      onDelete();
    };
    cityName.appendChild(deleteBtn);
  }

  // Create clock face
  const clockFace = document.createElement('div');
  clockFace.className = 'clock-face';
  clockFace.setAttribute('role', 'img');
  clockFace.setAttribute('aria-label', `Analog clock showing time for ${city.name}`);

  // Add hour markers (12 markers)
  for (let i = 0; i < 12; i++) {
    const marker = document.createElement('div');
    marker.className = 'clock-marker';
    // Position at center, offset to edge, then rotate around center
    marker.style.transform = `translateX(-50%) translateY(-50%) translateY(-45%) rotate(${i * 30}deg)`;
    clockFace.appendChild(marker);
  }

  // Create clock hands
  const hourHand = document.createElement('div');
  hourHand.className = 'clock-hand hour-hand';

  const minuteHand = document.createElement('div');
  minuteHand.className = 'clock-hand minute-hand';

  const secondHand = document.createElement('div');
  secondHand.className = 'clock-hand second-hand';

  const center = document.createElement('div');
  center.className = 'clock-center';

  clockFace.appendChild(hourHand);
  clockFace.appendChild(minuteHand);
  clockFace.appendChild(secondHand);
  clockFace.appendChild(center);

  // Assemble container
  container.appendChild(cityName);
  container.appendChild(clockFace);

  // Initial time update
  updateClockHands(container, city);

  return container;
}

/**
 * Update the clock hands to show current time for the city
 * @param container - The clock container element
 * @param city - The city to display time for
 * @param customTime - Optional custom time (for manual mode)
 */
export function updateClockHands(
  container: HTMLElement,
  city: City,
  customTime?: Date
): void {
  const time = customTime || getCurrentTime();
  const localTime = calculateTimezoneTime(time, city.timezone);

  const hours = localTime.getHours();
  const minutes = localTime.getMinutes();
  const seconds = localTime.getSeconds();

  // Calculate degrees for each hand
  const secondsDegrees = (seconds / 60) * 360;
  const minutesDegrees = (minutes / 60) * 360 + (seconds / 60) * 6;
  const hoursDegrees = ((hours % 12) / 12) * 360 + (minutes / 60) * 30;

  // Update hand rotations
  const hourHand = container.querySelector('.hour-hand') as HTMLElement;
  const minuteHand = container.querySelector('.minute-hand') as HTMLElement;
  const secondHand = container.querySelector('.second-hand') as HTMLElement;

  if (hourHand) {
    hourHand.style.transform = `translateX(-50%) rotate(${hoursDegrees}deg)`;
  }
  if (minuteHand) {
    minuteHand.style.transform = `translateX(-50%) rotate(${minutesDegrees}deg)`;
  }
  if (secondHand) {
    secondHand.style.transform = `translateX(-50%) rotate(${secondsDegrees}deg)`;
  }
}
