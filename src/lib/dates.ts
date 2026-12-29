import type { YearMonth } from "@/types/content";

const parts = (value: YearMonth) => value.split("-").map(Number) as [number, number];

export function formatMonth(value: YearMonth): string {
  const [year, month] = parts(value);
  return new Date(Date.UTC(year, month - 1)).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatDay(value: string): string {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Counts both the first and the last month, as resumes do. */
export function formatDuration(start: YearMonth, end: YearMonth): string {
  const [startYear, startMonth] = parts(start);
  const [endYear, endMonth] = parts(end);
  const total = (endYear - startYear) * 12 + (endMonth - startMonth) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  return [
    years && `${years} ${years === 1 ? "year" : "years"}`,
    months && `${months} ${months === 1 ? "month" : "months"}`,
  ]
    .filter(Boolean)
    .join(" ");
}

interface Period {
  startDate?: YearMonth;
  endDate?: YearMonth;
  current?: boolean;
  durationLabel?: string;
}

/** Never guesses: with a missing date it falls back to what is known. */
export function describePeriod(period: Period): { range?: string; duration?: string } {
  const { startDate, endDate, current, durationLabel } = period;
  if (startDate && endDate) {
    return {
      range: `${formatMonth(startDate)} – ${formatMonth(endDate)}`,
      duration: formatDuration(startDate, endDate),
    };
  }
  if (startDate && current) return { range: `${formatMonth(startDate)} – Present` };
  if (startDate) return { range: `From ${formatMonth(startDate)}`, duration: durationLabel };
  if (endDate) return { range: `Until ${formatMonth(endDate)}`, duration: durationLabel };
  return { duration: durationLabel };
}
