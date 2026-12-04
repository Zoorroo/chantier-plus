import { weekKey } from "./dates";
import { DomainError, type TimeEntry } from "./types";

export function sumHours(values: number[]): number {
  const cents = values.reduce((total, hours) => total + Math.round(hours * 100), 0);
  return cents / 100;
}

export function hoursBetween(startedAt: string, endedAt: string): number {
  const start = Date.parse(startedAt);
  const end = Date.parse(endedAt);
  if (Number.isNaN(start) || Number.isNaN(end)) {
    throw new DomainError("Horodatage de pointage invalide.");
  }
  if (end < start) {
    throw new DomainError("L'heure de départ est antérieure à l'arrivée.");
  }
  return Math.round(((end - start) / 3_600_000) * 100) / 100;
}

export function openEntry(entries: TimeEntry[], profileId: string): TimeEntry | undefined {
  return entries.find((entry) => entry.profileId === profileId && entry.endedAt === null);
}

export function planClockIn(
  entries: TimeEntry[],
  input: {
    id: string;
    companyId: string;
    profileId: string;
    chantierId: string;
    at: string;
  },
): TimeEntry {
  if (Number.isNaN(Date.parse(input.at))) {
    throw new DomainError("Horodatage de pointage invalide.");
  }
  if (openEntry(entries, input.profileId)) {
    throw new DomainError("Une arrivée est déjà pointée. Pointez le départ avant une nouvelle arrivée.");
  }
  return {
    id: input.id,
    companyId: input.companyId,
    profileId: input.profileId,
    chantierId: input.chantierId,
    startedAt: input.at,
    endedAt: null,
    hours: null,
  };
}

export function planClockOut(entries: TimeEntry[], profileId: string, at: string): TimeEntry {
  const current = openEntry(entries, profileId);
  if (!current) {
    throw new DomainError("Aucune arrivée en cours.");
  }
  const hours = hoursBetween(current.startedAt, at);
  return { ...current, endedAt: at, hours };
}

export function hoursInWeek(entries: TimeEntry[], week: string): number {
  return sumHours(
    entries
      .filter((entry) => entry.hours !== null && weekKey(entry.startedAt.slice(0, 10)) === week)
      .map((entry) => entry.hours ?? 0),
  );
}

export function workersInWeek(entries: TimeEntry[], week: string): number {
  return new Set(
    entries
      .filter((entry) => entry.hours !== null && weekKey(entry.startedAt.slice(0, 10)) === week)
      .map((entry) => entry.profileId),
  ).size;
}
