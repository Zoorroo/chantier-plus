import { delayDays } from "./dates";
import type { Task, TaskStatus } from "./types";

export function isTaskLate(task: Pick<Task, "status" | "dueOn">, today: string): boolean {
  return task.status !== "done" && task.dueOn !== null && task.dueOn < today;
}

export function taskDelayDays(task: Pick<Task, "status" | "dueOn">, today: string): number {
  if (!isTaskLate(task, today) || !task.dueOn) return 0;
  return delayDays(task.dueOn, today);
}

export function progressPercent(tasks: Pick<Task, "status">[]): number {
  if (tasks.length === 0) return 0;
  const done = tasks.filter((task) => task.status === "done").length;
  return Math.round((done / tasks.length) * 100);
}

export function countOpenTasks(tasks: Pick<Task, "status">[]): number {
  return tasks.filter((task) => task.status !== "done").length;
}

export function countLateTasks(tasks: Pick<Task, "status" | "dueOn">[], today: string): number {
  return tasks.filter((task) => isTaskLate(task, today)).length;
}

export function countOpenSnags(tasks: Pick<Task, "kind" | "status">[]): number {
  return tasks.filter((task) => task.kind === "snag" && task.status !== "done").length;
}

export function nextTaskStatus(status: TaskStatus, kind: Task["kind"]): TaskStatus {
  if (status === "done") return kind === "snag" ? "snag" : "planned";
  return "done";
}

export function groupTasksByLot(tasks: Task[]): { lot: string; tasks: Task[]; done: number }[] {
  const sorted = [...tasks].sort((a, b) => a.sortOrder - b.sortOrder || a.title.localeCompare(b.title, "fr"));
  const order: string[] = [];
  const map = new Map<string, Task[]>();
  for (const task of sorted) {
    const list = map.get(task.lot);
    if (!list) {
      order.push(task.lot);
      map.set(task.lot, [task]);
    } else {
      list.push(task);
    }
  }
  return order.map((lot) => {
    const items = map.get(lot) ?? [];
    return {
      lot,
      tasks: items,
      done: items.filter((task) => task.status === "done").length,
    };
  });
}
