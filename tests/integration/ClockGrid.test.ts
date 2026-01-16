/**
 * Integration tests for Clock Grid - Marker Distribution Verification
 * Tests visual positioning of markers to ensure they're not stacked
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { createClock } from '../../src/components/Clock';
import type { City } from '../../src/types/City';

describe('Clock Grid Integration - Marker Distribution', () => {
  let container: HTMLElement;
  const testCities: City[] = [
    { id: 'city1', name: 'New York', country: 'USA', timezone: 'America/New_York', utcOffset: 'UTC-5/UTC-4' },
    { id: 'city2', name: 'London', country: 'UK', timezone: 'Europe/London', utcOffset: 'UTC+0/UTC+1' },
    { id: 'city3', name: 'Tokyo', country: 'Japan', timezone: 'Asia/Tokyo', utcOffset: 'UTC+9' },
  ];

  beforeEach(() => {
    // Clean up DOM and create container
    document.body.innerHTML = '';
    container = document.createElement('div');
    container.className = 'clock-grid';
    document.body.appendChild(container);
  });

  it('should render markers distributed around clock face', () => {
    // Create a clock
    const clockElement = createClock({
      city: testCities[0]!,
      isDefault: true,
    });
    container.appendChild(clockElement);

    // Get all markers
    const markers = clockElement.querySelectorAll('.clock-marker');
    expect(markers.length).toBe(12);

    // Get computed styles/transforms to verify distribution
    // Check that markers have different transforms (not all the same)
    const transforms = Array.from(markers).map((marker) =>
      (marker as HTMLElement).style.transform
    );

    // All transforms should be unique (different rotation angles)
    const uniqueTransforms = new Set(transforms);
    expect(uniqueTransforms.size).toBe(12);

    // Verify markers are not stacked by checking rotation angles are different
    const rotations = transforms.map((transform) => {
      const match = transform.match(/rotate\((\d+)deg\)/);
      return match ? parseInt(match[1]!) : null;
    });

    // Check we have 12 distinct rotation values
    const uniqueRotations = new Set(rotations.filter((r): r is number => r !== null));
    expect(uniqueRotations.size).toBe(12);

    // Verify the rotations are at 30-degree intervals (0, 30, 60, ..., 330)
    const expectedRotations = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
    const sortedRotations = Array.from(uniqueRotations).sort((a, b) => a - b);

    sortedRotations.forEach((rotation, index) => {
      expect(rotation).toBe(expectedRotations[index]);
    });
  });

  it('should maintain marker distribution across multiple clock instances', () => {
    // Create multiple clocks
    const clockElements = testCities.map((city) =>
      createClock({ city, isDefault: false })
    );

    clockElements.forEach((clockElement) => {
      container.appendChild(clockElement);
    });

    // Verify each clock has correctly distributed markers
    clockElements.forEach((clockElement) => {
      const markers = clockElement.querySelectorAll('.clock-marker');
      expect(markers.length).toBe(12);

      // Check unique transforms for this clock
      const transforms = Array.from(markers).map((marker) =>
        (marker as HTMLElement).style.transform
      );
      const uniqueTransforms = new Set(transforms);

      expect(uniqueTransforms.size).toBe(12);
    });
  });

  it('should have markers positioned with correct CSS transform pattern', () => {
    const clockElement = createClock({
      city: testCities[0]!,
      isDefault: true,
    });
    container.appendChild(clockElement);

    const markers = clockElement.querySelectorAll('.clock-marker');

    markers.forEach((marker) => {
      const transform = (marker as HTMLElement).style.transform;

      // Transform should contain both translate and rotate
      expect(transform).toMatch(/translate\(-50%,\s*0\)/);
      expect(transform).toMatch(/rotate\(\d+deg\)/);
    });
  });
});
