import { redirect } from "next/navigation";
import { clockInAction, clockOutAction } from "../../../server/actions";
import { loadWorkspace } from "../../../server/queries";
import { btn, PageHeader } from "../../../components/ui";
import { weekKey } from "../../../lib/domain/dates";
import { formatDateTime, formatHours } from "../../../lib/domain/labels";
import { canMutateOperations } from "../../../lib/domain/permissions";
import { openEntry } from "../../../lib/domain/time";

export const instant = false;

export default async function PointagePage({ searchParams }: { searchParams: Promise<{ erreur?: string }> }) {
  const data = await loadWorkspace();
  if (!canMutateOperations(data.user.role)) redirect("/");
  const { erreur } = await searchParams;
  const week = weekKey(data.today);
  const rows = data.entries
    .filter((entry) => weekKey(entry.startedAt.slice(0, 10)) === week)
    .sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  const names = new Map(data.profiles.map((profile) => [profile.id, profile.fullName]));
  const sites = new Map(data.chantiers.map((chantier) => [chantier.id, chantier.name]));
  const running = openEntry(data.entries, data.user.id);

  return (
    <>
      <PageHeader title="Pointage" subtitle={`Semaine en cours · ${formatHours(rows.reduce((sum, entry) => sum + (entry.hours ?? 0), 0))}`} user={data.user} />
      <section className="mb-4 rounded-xl border border-line bg-white p-[18px]">
        {erreur ? <p className="mb-3 text-sm text-danger">Choisissez un chantier avant de pointer.</p> : null}
        {running ? (
          <form action={clockOutAction} className="flex flex-wrap items-center gap-3">
            <p className="text-sm">Arrivée en cours sur {sites.get(running.chantierId) ?? "un chantier"}.</p>
            <button className={btn()}>Pointer mon départ</button>
          </form>
        ) : (
          <form action={clockInAction} className="flex flex-wrap items-end gap-3">
            <label className="field min-w-56">
              Chantier
              <select name="chantierId" defaultValue={data.chantiers[0]?.id}>
                {data.chantiers.map((chantier) => (
                  <option key={chantier.id} value={chantier.id}>{chantier.name}</option>
                ))}
              </select>
            </label>
            <button className={btn()}>Pointer mon arrivée</button>
          </form>
        )}
      </section>
      <section className="overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium text-muted">
              <th className="px-3 py-2.5">Compagnon</th>
              <th className="px-3 py-2.5">Chantier</th>
              <th className="px-3 py-2.5">Début</th>
              <th className="px-3 py-2.5">Fin</th>
              <th className="px-3 py-2.5">Heures</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((entry) => (
              <tr key={entry.id} className="border-t border-line">
                <td className="px-3 py-3">{names.get(entry.profileId) ?? "—"}</td>
                <td className="px-3 py-3">{sites.get(entry.chantierId) ?? "—"}</td>
                <td className="px-3 py-3">{formatDateTime(entry.startedAt)}</td>
                <td className="px-3 py-3">{entry.endedAt ? formatDateTime(entry.endedAt) : "En cours"}</td>
                <td className="px-3 py-3">{entry.hours === null ? "—" : formatHours(entry.hours)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
