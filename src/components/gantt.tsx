import { Fragment } from "react";
import Link from "next/link";
import { ganttColumns, PLAN_WEEK_LABELS } from "../lib/domain/dates";
import { progressPercent } from "../lib/domain/progress";
import type { Chantier, Task } from "../lib/domain/types";

export function Gantt({ chantiers, tasks, onlyBoard = false }: { chantiers: Chantier[]; tasks: Task[]; onlyBoard?: boolean }) {
  const rows = chantiers.filter((chantier) => (onlyBoard ? chantier.boardGantt : true));
  return (
    <div className="mt-1.5 overflow-x-auto">
      <div className="grid min-w-[760px] items-center gap-y-2.5 text-xs" style={{ gridTemplateColumns: "160px repeat(10, minmax(0, 1fr))" }}>
        <span style={{ gridColumn: 1, gridRow: 1 }} />
        {PLAN_WEEK_LABELS.map((label, index) => (
          <span key={label} className="text-center text-muted" style={{ gridColumn: index + 2, gridRow: 1 }}>{label}</span>
        ))}
        {rows.map((chantier, index) => {
          const row = index + 2;
          const placement = ganttColumns(chantier.phaseStart, chantier.phaseEnd);
          const progress = progressPercent(tasks.filter((task) => task.chantierId === chantier.id));
          const label = chantier.showProgressOnBar ? `${chantier.phaseLabel} · ${progress} %` : chantier.phaseLabel;
          return (
            <Fragment key={chantier.id}>
              <span className="truncate pr-2 font-medium text-ink" style={{ gridColumn: 1, gridRow: row }}>{chantier.name}</span>
              {placement ? (
                <Link
                  href={`/chantiers/${chantier.id}`}
                  className="h-[22px] truncate rounded-md px-2 text-[11px] leading-[22px] text-white"
                  style={{ gridColumn: placement.gridColumn, gridRow: row, background: chantier.phaseColor }}
                >
                  {label}
                </Link>
              ) : null}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
