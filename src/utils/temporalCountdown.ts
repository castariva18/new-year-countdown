// Temporal API countdown engine following Modern Web Guidance.
// Feature-detects native Temporal and dynamically imports temporal-polyfill when unavailable.

import type { Temporal as TemporalNamespace } from "temporal-polyfill";

type TemporalLike = typeof TemporalNamespace;

let cachedTemporal: TemporalLike | null = null;

export async function loadTemporal(): Promise<TemporalLike> {
  if (cachedTemporal) return cachedTemporal;

  const nativeTemporal = (globalThis as { Temporal?: TemporalLike }).Temporal;
  if (nativeTemporal) {
    cachedTemporal = nativeTemporal;
    return cachedTemporal;
  }

  const polyfill = await import("temporal-polyfill");
  (globalThis as { Temporal?: TemporalLike }).Temporal = polyfill.Temporal;
  cachedTemporal = polyfill.Temporal;
  return cachedTemporal;
}

export interface CountdownSnapshot {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  isComplete: boolean;
  isFinalCountdown: boolean;
  /** 0 (far) to 1 (imminent impact at 00:00:00) */
  proximity: number;
  isoDuration: string;
  accessibleDuration: string;
  timeZone: string;
}

const TARGET_DATE_STR = "2027-01-01";
const TARGET_TIME_STR = "00:00:00";

function formatAccessibleDuration(
  days: number,
  hours: number,
  minutes: number,
  seconds: number
): string {
  try {
    const DurationFormatCtor = (
      Intl as unknown as {
        DurationFormat?: new (
          locale: string,
          opts: { style: "long" | "short" | "narrow" | "digital" }
        ) => { format: (d: Record<string, number>) => string };
      }
    ).DurationFormat;

    if (DurationFormatCtor) {
      const formatter = new DurationFormatCtor("en-US", { style: "long" });
      return formatter.format({ days, hours, minutes, seconds });
    }
  } catch {
    // Graceful fallback if DurationFormat throws on older runtimes
  }

  return `${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`;
}

/**
 * Calculates remaining time until 2027-01-01 00:00:00 in the user's local IANA time zone.
 * Supports optional simulatedSecondsOverride for Demo / Preview modes.
 */
export function computeCountdownSnapshot(
  TemporalApi: TemporalLike,
  simulatedSecondsOverride: number | null = null
): CountdownSnapshot {
  const now = TemporalApi.Now.zonedDateTimeISO();
  const timeZone = now.timeZoneId;

  if (simulatedSecondsOverride !== null) {
    const clamped = Math.max(0, Math.floor(simulatedSecondsOverride));
    const isComplete = clamped <= 0;
    const duration = TemporalApi.Duration.from({ seconds: clamped }).round({
      largestUnit: "day",
    });

    const days = duration.days;
    const hours = duration.hours;
    const minutes = duration.minutes;
    const seconds = duration.seconds;

    // For T-10s simulation, ramp proximity sharply from 0.42 -> 1.0
    const proximity = isComplete
      ? 1
      : Math.min(1, Math.max(0.42, 1 - (clamped / 12) * 0.58));

    return {
      days,
      hours,
      minutes,
      seconds,
      totalSeconds: clamped,
      isComplete,
      isFinalCountdown: !isComplete && clamped <= 10,
      proximity,
      isoDuration: duration.toString(),
      accessibleDuration: formatAccessibleDuration(
        days,
        hours,
        minutes,
        seconds
      ),
      timeZone,
    };
  }

  const target = TemporalApi.PlainDate.from(TARGET_DATE_STR)
    .toPlainDateTime(TARGET_TIME_STR)
    .toZonedDateTime(timeZone);

  const remaining = now.until(target, {
    largestUnit: "day",
    smallestUnit: "second",
  });

  if (remaining.sign <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalSeconds: 0,
      isComplete: true,
      isFinalCountdown: false,
      proximity: 1,
      isoDuration: "PT0S",
      accessibleDuration: "0 seconds",
      timeZone,
    };
  }

  const days = remaining.days;
  const hours = remaining.hours;
  const minutes = remaining.minutes;
  const seconds = remaining.seconds;
  const totalSeconds =
    days * 86400 + hours * 3600 + minutes * 60 + seconds;

  // Map 24 hours -> 0.15..1.0 proximity curve so worlds noticeably converge on New Year's Eve
  const windowSeconds = 24 * 3600;
  const normalized = Math.max(0, Math.min(1, 1 - totalSeconds / windowSeconds));
  const proximity = 0.15 + Math.pow(normalized, 1.45) * 0.85;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalSeconds,
    isComplete: false,
    isFinalCountdown: totalSeconds <= 10,
    proximity,
    isoDuration: remaining.toString(),
    accessibleDuration: formatAccessibleDuration(days, hours, minutes, seconds),
    timeZone,
  };
}
