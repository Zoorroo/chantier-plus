import { isTaskLate } from "./progress";
import type { ChantierStatus, Role, Task } from "./types";

export function roleLabel(role: Role): string {
  if (role === "conducteur") return "Conducteur de travaux";
  if (role === "compagnon") return "Compagnon";
  return "Client";
}

export function chantierStatusLabel(status: ChantierStatus, delayDays: number): string {
  if (status === "on_track") return "Dans les temps";
  if (status === "watch") return "Vigilance";
  if (status === "delayed") return `Retard ${delayDays} j`;
  if (status === "reception") return "Réception";
  return "En attente permis";
}

export function chantierStatusTone(status: ChantierStatus): "ok" | "wa" | "ko" | "muted" {
  if (status === "on_track" || status === "reception") return "ok";
  if (status === "watch") return "wa";
  if (status === "delayed") return "ko";
  return "muted";
}

export function taskStatusLabel(task: Pick<Task, "status" | "dueOn">, today: string): string {
  if (task.status === "done") return "Fait";
  if (task.status === "snag") return "Réserve";
  if (task.status === "to_confirm") return "À confirmer";
  if (isTaskLate(task, today)) return "Retard";
  return "Planifié";
}

export function taskStatusTone(
  task: Pick<Task, "status" | "dueOn">,
  today: string,
): "ok" | "wa" | "ko" | "in" {
  if (task.status === "done") return "ok";
  if (task.status === "snag" || isTaskLate(task, today)) return "ko";
  if (task.status === "to_confirm") return "wa";
  return "in";
}

export function formatHours(value: number): string {
  const rounded = Math.round(value * 10) / 10;
  const text = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(".", ",");
  return `${text} h`;
}

export function formatShortDate(iso: string): string {
  const [, month, day] = iso.split("-");
  return `${Number(day)}/${month}`;
}

export function formatLongDate(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(`${iso}T12:00:00Z`));
}

export function formatDateTime(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Paris",
  }).format(new Date(iso));
}

export function chantiersToCsv(
  rows: {
    name: string;
    clientName: string;
    lead: string;
    progress: number;
    status: string;
    nextStep: string;
  }[],
): string {
  const header = ["Chantier", "Client", "Conducteur", "Avancement", "Statut", "Prochaine étape"];
  const lines = rows.map((row) =>
    [row.name, row.clientName, row.lead, `${row.progress} %`, row.status, row.nextStep]
      .map(csvCell)
      .join(";"),
  );
  return `\uFEFF${[header.join(";"), ...lines].join("\n")}\n`;
}

function csvCell(value: string): string {
  if (/[";\n]/.test(value)) return `"${value.replaceAll('"', '""')}"`;
  return value;
}
