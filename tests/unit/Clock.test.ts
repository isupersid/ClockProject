/**
 * Unit tests for Clock component marker positioning
 * Testing the fix for bug where markers are stacked at 12 o'clock instead of distributed
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { createClock } from '../../src/components/Clock';
import type { City } from '../../src/types/City';

describe('Clock Component - Marker Positioning', () => {
  let container: HTMLElement;
  const mockCity: City = {
    id: 'test-city',
    name: 'Test City',
    country: 'Test Country',
    timezone: 'UTC',
    utcOffset: 'UTC+0',
  };

  beforeEach(() => {
    // Clean up DOM before each test
    document.body.innerHTML = '';
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  it('should create 12 clock markers', () => {
    const clockElement = createClock({
      city: mockCity,
      isDefault: true,
    });
    container.appendChild(clockElement);

    const markers = clockElement.querySelectorAll('.clock-marker');
    expect(markers.length).toBe(12);
  });

  it('should apply correct rotation angles to markers', () => {
    const clockElement = createClock({
      city: mockCity,
      isDefault: true,
    });
    container.appendChild(clockElement);

    const markers = clockElement.querySelectorAll('.clock-marker');
    const expectedAngles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

    markers.forEach((marker, index) => {
      const transform = (marker as HTMLElement).style.transform;
      const expectedAngle = expectedAngles[index];

      // Check that transform includes rotate with correct angle
      expect(transform).toContain(`rotate(${expectedAngle}deg)`);
    });
  });

  it('should apply proper translate transform to markers', () => {
    const clockElement = createClock({
      city: mockCity,
      isDefault: true,
    });
    container.appendChild(clockElement);

    const markers = clockElement.querySelectorAll('.clock-marker');

    markers.forEach((marker) => {
      const transform = (marker as HTMLElement).style.transform;

      // Check that transform starts with translate(-50%, 0) or contains it
      // This ensures horizontal centering before rotation
      expect(transform).toMatch(/translate\(-50%,\s*0\)/);
    });
  });

  it('should have markers with correct DOM structure', () => {
    const clockElement = createClock({
      city: mockCity,
      isDefault: true,
    });
    container.appendChild(clockElement);

    const clockFace = clockElement.querySelector('.clock-face');
    expect(clockFace).toBeTruthy();

    const markers = clockFace?.querySelectorAll('.clock-marker');
    expect(markers?.length).toBe(12);

    // Verify each marker is a direct child of clock-face
    markers?.forEach((marker) => {
      expect(marker.parentElement).toBe(clockFace);
    });
  });
});
