import { weekKey } from "./dates";
import { countLateTasks, countOpenSnags, countOpenTasks } from "./progress";
import { hoursInWeek, workersInWeek } from "./time";
import type { Chantier, Task, TimeEntry } from "./types";

export type DashboardKpis = {
  activeChantiers: number;
  startingThisMonth: number;
  openTasks: number;
  lateTasks: number;
  hoursThisWeek: number;
  workersThisWeek: number;
  openSnags: number;
  receptions: number;
};

export function dashboardKpis(input: {
  chantiers: Chantier[];
  tasks: Task[];
  entries: TimeEntry[];
  today: string;
}): DashboardKpis {
  const month = input.today.slice(0, 7);
  const week = weekKey(input.today);
  return {
    activeChantiers: input.chantiers.length,
    startingThisMonth: input.chantiers.filter((chantier) => chantier.projectStart.startsWith(month)).length,
    openTasks: countOpenTasks(input.tasks),
    lateTasks: countLateTasks(input.tasks, input.today),
    hoursThisWeek: hoursInWeek(input.entries, week),
    workersThisWeek: workersInWeek(input.entries, week),
    openSnags: countOpenSnags(input.tasks),
    receptions: input.chantiers.filter((chantier) => chantier.status === "reception").length,
  };
}
