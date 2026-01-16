/**
 * Represents the global time state for all clocks
 * Used to synchronize time across all clock instances
 */
export interface TimeState {
  /** Current mode: "realtime" shows actual current time, "manual" shows adjusted time */
  mode: "realtime" | "manual";

  /** Base time used for manual mode adjustments */
  baseTime: Date;

  /** Offset in minutes from baseTime (used when scrolling to adjust time) */
  offset: number;
}
