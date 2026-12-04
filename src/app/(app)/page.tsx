import Link from "next/link";
import { clockInAction, clockOutAction } from "../../server/actions";
import { loadWorkspace } from "../../server/queries";
import { Gantt } from "../../components/gantt";
import { CreateChantierButton } from "../../components/interactive";
import { btn, KpiCard, PageHeader, ProgressMeter, StatusPill } from "../../components/ui";
import { isoWeek } from "../../lib/domain/dates";
import { dashboardKpis } from "../../lib/domain/kpis";
import {
  chantierStatusLabel,
  chantierStatusTone,
  formatHours,
  formatShortDate,
} from "../../lib/domain/labels";
import { canCreateChantier, canExport, canMutateOperations } from "../../lib/domain/permissions";
import { progressPercent, taskDelayDays } from "../../lib/domain/progress";
import { openEntry } from "../../lib/domain/time";
import type { Activity } from "../../lib/domain/types";

export const instant = false;

const dots = {
  green: "bg-[#12B76A]",
  blue: "bg-brand",
  amber: "bg-[#F79009]",
  red: "bg-danger",
};

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const data = await loadWorkspace();
  const kpis = dashboardKpis({
    chantiers: data.chantiers,
    tasks: data.tasks,
    entries: data.entries,
    today: data.today,
  });
  const query = q.trim().toLowerCase();
  const listed = query
    ? data.chantiers.filter((chantier) => `${chantier.name} ${chantier.clientName}`.toLowerCase().includes(query))
    : data.chantiers;
  const leads = data.profiles.filter((profile) => profile.role !== "client");
  const names = new Map(data.profiles.map((profile) => [profile.id, profile.fullName]));
  const colorOrder = { blue: 0, amber: 1, green: 2, red: 3 };
  const todayTasks = data.tasks
    .filter((task) => task.showOnToday)
    .sort((a, b) => (colorOrder[a.todayColor ?? "blue"] ?? 0) - (colorOrder[b.todayColor ?? "blue"] ?? 0));
  const running = openEntry(data.entries, data.user.id);
  const defaultChantier =
    todayTasks[0]?.chantierId ?? data.chantiers.find((chantier) => chantier.leadId === data.user.id)?.id ?? data.chantiers[0]?.id;
  const week = isoWeek(data.today).week;

  return (
    <>
      <PageHeader title={`Bonjour ${data.user.firstName}`} subtitle={`Semaine ${week} · Données de démonstration`} user={data.user}>
        <div className="hidden items-center gap-2.5 md:flex">
          <form action="/">
            <input
              name="q"
              defaultValue={q}
              placeholder="Rechercher un chantier…"
              aria-label="Rechercher un chantier"
              className="w-[260px] rounded-lg border border-line bg-white px-3.5 py-2 text-sm text-ink placeholder:text-muted"
            />
          </form>
          {canExport(data.user.role) ? <a className={btn("ghost")} href="/api/export/chantiers">Exporter</a> : null}
          {canCreateChantier(data.user.role) ? (
            <CreateChantierButton leads={leads} today={data.today} currentLeadId={data.user.id} />
          ) : null}
        </div>
      </PageHeader>

      <section className="mb-4 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
        <KpiCard label="Chantiers en cours" value={String(kpis.activeChantiers)} detail={`${kpis.startingThisMonth} démarrent ce mois-ci`} />
        <KpiCard label="Tâches en retard" value={String(kpis.lateTasks)} detail={`sur ${kpis.openTasks} ouvertes`} alert={kpis.lateTasks > 0} />
        <KpiCard label="Heures pointées (sem.)" value={formatHours(kpis.hoursThisWeek)} detail={`${kpis.workersThisWeek} compagnons`} />
        <KpiCard label="Réserves à lever" value={String(kpis.openSnags)} detail={`${kpis.receptions} chantiers en réception`} />
      </section>

      <section className="mb-4 rounded-xl border border-line bg-white p-[18px] md:hidden">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-display text-base font-semibold">Aujourd’hui</h2>
          <StatusPill tone="in">{todayTasks.length} tâches</StatusPill>
        </div>
        <ul>
          {todayTasks.map((task) => {
            const chantier = data.chantiers.find((item) => item.id === task.chantierId);
            const late = taskDelayDays(task, data.today);
            return (
              <li key={task.id} className="flex gap-2.5 border-b border-line py-2.5 text-sm last:border-b-0">
                <i className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${dots[task.todayColor ?? "blue"]}`} />
                <span>
                  {task.title}
                  {late > 0 ? ` (retard ${late} j)` : ""} — {chantier?.name}
                </span>
              </li>
            );
          })}
        </ul>
        {canMutateOperations(data.user.role) ? (
          running ? (
            <form action={clockOutAction} className="mt-3.5">
              <button className={`${btn()} w-full`}>Pointer mon départ</button>
            </form>
          ) : (
            <form action={clockInAction} className="mt-3.5">
              <input type="hidden" name="chantierId" value={defaultChantier ?? ""} />
              <button className={`${btn()} w-full`} disabled={!defaultChantier}>Pointer mon arrivée</button>
            </form>
          )
        ) : null}
      </section>

      <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
        <section className="hidden rounded-xl border border-line bg-white p-[18px] md:block">
          <div className="mb-2.5 flex items-center justify-between">
            <h2 className="font-display text-base font-semibold">Planning des chantiers</h2>
            <span className="text-[11px] text-muted">Nov. → janv.</span>
          </div>
          <Gantt chantiers={data.chantiers} tasks={data.tasks} onlyBoard />
        </section>
        <ActivityFeed activities={data.activities} />
      </div>

      <section className="mt-4 hidden overflow-hidden rounded-xl border border-line bg-white md:block">
        <div className="flex items-center justify-between px-[18px] pt-[18px]">
          <h2 className="font-display text-base font-semibold">Chantiers en cours</h2>
          <span className="text-[11px] text-muted">{data.chantiers.length} chantiers</span>
        </div>
        <table className="mt-2 w-full border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium text-muted">
              <th className="px-3 py-2.5">Chantier</th>
              <th className="px-3 py-2.5">Client</th>
              <th className="px-3 py-2.5">Conducteur</th>
              <th className="px-3 py-2.5">Avancement</th>
              <th className="px-3 py-2.5">Statut</th>
              <th className="px-3 py-2.5">Prochaine étape</th>
            </tr>
          </thead>
          <tbody>
            {listed.map((chantier) => {
              const progress = progressPercent(data.tasks.filter((task) => task.chantierId === chantier.id));
              return (
                <tr key={chantier.id} className="border-t border-line">
                  <td className="px-3 py-3 font-semibold"><Link href={`/chantiers/${chantier.id}`}>{chantier.name}</Link></td>
                  <td className="px-3 py-3">{chantier.clientName}</td>
                  <td className="px-3 py-3">{shortName(names.get(chantier.leadId) ?? "—")}</td>
                  <td className="px-3 py-3"><ProgressMeter value={progress} /></td>
                  <td className="px-3 py-3">
                    <StatusPill tone={chantierStatusTone(chantier.status)}>
                      {chantierStatusLabel(chantier.status, chantier.delayDays)}
                    </StatusPill>
                  </td>
                  <td className="px-3 py-3">
                    {chantier.nextStep}
                    {chantier.nextStepOn ? ` · ${formatShortDate(chantier.nextStepOn)}` : ""}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {listed.length === 0 ? <p className="px-[18px] py-6 text-sm text-muted">Aucun chantier ne correspond.</p> : null}
      </section>
    </>
  );
}

function ActivityFeed({ activities }: { activities: Activity[] }) {
  return (
    <section className="rounded-xl border border-line bg-white p-[18px]">
      <div className="mb-1 flex items-center justify-between">
        <h2 className="font-display text-base font-semibold">Activité</h2>
        <span className="text-[11px] text-muted">temps réel</span>
      </div>
      <ul>
        {activities.slice(0, 6).map((item) => (
          <li key={item.id} className="flex gap-2.5 border-b border-line py-2.5 text-[13px] last:border-b-0">
            <i className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${dots[item.tone]}`} />
            <span>{item.actorName ? <strong>{item.actorName} </strong> : null}{item.body}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function shortName(fullName: string): string {
  const parts = fullName.split(" ");
  const last = parts.at(-1);
  if (!last || parts.length < 2) return fullName;
  return `${parts.slice(0, -1).join(" ")} ${last.charAt(0)}.`;
}
