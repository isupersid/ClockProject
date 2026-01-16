/**
 * Represents a single clock instance displaying time for a specific city
 */
export interface Clock {
  /** Unique identifier for this clock instance */
  id: string;

  /** Reference to the city this clock displays */
  cityId: string;

  /** Whether this is a default clock (cannot be removed by user) */
  isDefault: boolean;

  /** Current displayed time (may differ from real-time if user adjusted) */
  currentTime: Date;
}
