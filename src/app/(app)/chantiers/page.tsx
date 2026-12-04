import Link from "next/link";
import { loadWorkspace } from "../../../server/queries";
import { CreateChantierButton } from "../../../components/interactive";
import { PageHeader, ProgressMeter, StatusPill } from "../../../components/ui";
import { chantierStatusLabel, chantierStatusTone } from "../../../lib/domain/labels";
import { canCreateChantier } from "../../../lib/domain/permissions";
import { progressPercent } from "../../../lib/domain/progress";

export const instant = false;

export default async function ChantiersPage() {
  const data = await loadWorkspace();
  const leads = data.profiles.filter((profile) => profile.role !== "client");
  const names = new Map(data.profiles.map((profile) => [profile.id, profile.fullName]));
  return (
    <>
      <PageHeader title="Chantiers" subtitle={`${data.chantiers.length} chantiers en cours · Données de démonstration`} user={data.user}>
        {canCreateChantier(data.user.role) ? (
          <CreateChantierButton leads={leads} today={data.today} currentLeadId={data.user.id} />
        ) : null}
      </PageHeader>
      <section className="overflow-hidden rounded-xl border border-line bg-white">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium text-muted">
              <th className="px-3 py-2.5">Chantier</th>
              <th className="px-3 py-2.5">Client</th>
              <th className="hidden px-3 py-2.5 md:table-cell">Conducteur</th>
              <th className="px-3 py-2.5">Avancement</th>
              <th className="px-3 py-2.5">Statut</th>
            </tr>
          </thead>
          <tbody>
            {data.chantiers.map((chantier) => (
              <tr key={chantier.id} className="border-t border-line">
                <td className="px-3 py-3 font-semibold"><Link href={`/chantiers/${chantier.id}`}>{chantier.name}</Link></td>
                <td className="px-3 py-3">{chantier.clientName}</td>
                <td className="hidden px-3 py-3 md:table-cell">{names.get(chantier.leadId)}</td>
                <td className="px-3 py-3">
                  <ProgressMeter value={progressPercent(data.tasks.filter((task) => task.chantierId === chantier.id))} />
                </td>
                <td className="px-3 py-3">
                  <StatusPill tone={chantierStatusTone(chantier.status)}>
                    {chantierStatusLabel(chantier.status, chantier.delayDays)}
                  </StatusPill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
