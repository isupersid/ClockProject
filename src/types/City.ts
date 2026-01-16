/**
 * Represents a geographic location with timezone information
 */
export interface City {
  /** Unique identifier (e.g., "new_york") */
  id: string;

  /** Display name (e.g., "New York") */
  name: string;

  /** IANA timezone identifier (e.g., "America/New_York") */
  timezone: string;

  /** UTC offset including DST (e.g., "UTC-5/UTC-4") */
  utcOffset: string;

  /** Country name for filtering/grouping */
  country: string;
}
