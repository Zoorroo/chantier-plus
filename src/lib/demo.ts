import { DEMO_TODAY } from "./domain/dates";

export function isDemoMode(): boolean {
  return process.env.DEMO_MODE !== "false";
}

export function appToday(): string {
  const override = process.env.APP_TODAY;
  if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) return override;
  if (isDemoMode()) return DEMO_TODAY;
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date());
}

/** Clock timestamps stay on the demo day so the semaine 47 story does not drift. */
export function appNowIso(): string {
  if (!isDemoMode() && !process.env.APP_TODAY) return new Date().toISOString();
  return `${appToday()}T${new Date().toISOString().slice(11)}`;
}
