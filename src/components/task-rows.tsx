import { toggleTaskAction } from "../server/actions";
import { taskStatusLabel, taskStatusTone } from "../lib/domain/labels";
import type { Task } from "../lib/domain/types";
import { StatusPill } from "./ui";

export function TaskRows({ tasks, today, interactive }: { tasks: Task[]; today: string; interactive: boolean }) {
  return (
    <div>
      {tasks.map((task) => (
        <div key={task.id} className="flex items-center gap-3 border-b border-line py-3 last:border-b-0">
          {interactive ? (
            <form action={toggleTaskAction}>
              <input type="hidden" name="taskId" value={task.id} />
              <button
                aria-label={task.status === "done" ? `Rouvrir ${task.title}` : `Terminer ${task.title}`}
                className={`grid h-[18px] w-[18px] place-items-center rounded-[5px] border text-[11px] leading-none text-white ${task.status === "done" ? "border-brand bg-brand" : "border-[#98A2B3] bg-white"}`}
              >
                {task.status === "done" ? "✓" : ""}
              </button>
            </form>
          ) : (
            <span className={`h-[18px] w-[18px] rounded-[5px] border ${task.status === "done" ? "border-brand bg-brand" : "border-[#98A2B3]"}`} />
          )}
          <div className="min-w-0 flex-1">
            <p className="font-medium text-ink">{task.title}</p>
            {task.detail ? <p className="text-xs text-muted">{task.detail}</p> : null}
          </div>
          <StatusPill tone={taskStatusTone(task, today)}>{taskStatusLabel(task, today)}</StatusPill>
        </div>
      ))}
    </div>
  );
}
