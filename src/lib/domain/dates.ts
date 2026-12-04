/** Frozen demo clock: Friday of ISO week 47, 2025. */
export const DEMO_TODAY = "2025-11-21";

/** Monday of ISO week 45, 2025 — first column of the planning board. */
export const PLAN_START = "2025-11-03";

export const PLAN_WEEK_LABELS = [
  "S45",
  "S46",
  "S47",
  "S48",
  "S49",
  "S50",
  "S51",
  "S52",
  "S1",
  "S2",
] as const;

const DAY_MS = 86_400_000;

export function parseDay(iso: string): number {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) {
    throw new DomainDateError(`Date invalide : ${iso}`);
  }
  return Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

class DomainDateError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DomainDateError";
  }
}

export function isoWeek(iso: string): { year: number; week: number } {
  const date = new Date(parseDay(iso));
  const day = date.getUTCDay() || 7;
  const thursday = new Date(date);
  thursday.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = Date.UTC(thursday.getUTCFullYear(), 0, 1);
  const week = Math.ceil(((thursday.getTime() - yearStart) / DAY_MS + 1) / 7);
  return { year: thursday.getUTCFullYear(), week };
}

export function weekKey(iso: string): string {
  const { year, week } = isoWeek(iso);
  return `${year}-W${String(week).padStart(2, "0")}`;
}

export function delayDays(dueOn: string, today: string): number {
  return Math.round((parseDay(today) - parseDay(dueOn)) / DAY_MS);
}

export function addDays(iso: string, days: number): string {
  const next = new Date(parseDay(iso) + days * DAY_MS);
  const month = String(next.getUTCMonth() + 1).padStart(2, "0");
  const day = String(next.getUTCDate()).padStart(2, "0");
  return `${next.getUTCFullYear()}-${month}-${day}`;
}

/**
 * CSS grid placement for a phase bar.
 * Column 1 is the chantier name. Week 0 starts at grid line 2.
 * `phaseEnd` is inclusive.
 */
export function ganttColumns(
  phaseStart: string,
  phaseEnd: string,
  rangeStart: string = PLAN_START,
  weekCount: number = PLAN_WEEK_LABELS.length,
): { gridColumn: string } | null {
  const start = Math.floor((parseDay(phaseStart) - parseDay(rangeStart)) / (7 * DAY_MS));
  const end = Math.floor((parseDay(phaseEnd) - parseDay(rangeStart)) / (7 * DAY_MS));
  if (end < 0 || start > weekCount - 1) return null;
  const first = Math.max(0, start);
  const last = Math.min(weekCount - 1, end);
  return { gridColumn: `${2 + first} / ${2 + last + 1}` };
}
