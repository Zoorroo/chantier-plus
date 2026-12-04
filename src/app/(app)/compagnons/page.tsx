import { redirect } from "next/navigation";
import { PageHeader, StatusPill } from "../../../components/ui";
import { weekKey } from "../../../lib/domain/dates";
import { formatHours, roleLabel } from "../../../lib/domain/labels";
import { hoursInWeek } from "../../../lib/domain/time";
import { loadWorkspace } from "../../../server/queries";

export const instant = false;

export default async function PeoplePage() {
  const data = await loadWorkspace();
  if (data.user.role === "client") redirect("/");
  const week = weekKey(data.today);
  const people = data.profiles.filter((profile) => profile.role !== "client");
  return (
    <>
      <PageHeader title="Compagnons" subtitle={`${people.length} personnes · ${data.company.name}`} user={data.user} />
      <section className="overflow-hidden rounded-xl border border-line bg-white">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium text-muted">
              <th className="px-3 py-2.5">Nom</th>
              <th className="px-3 py-2.5">Rôle</th>
              <th className="px-3 py-2.5">Heures (sem.)</th>
            </tr>
          </thead>
          <tbody>
            {people.map((person) => (
              <tr key={person.id} className="border-t border-line">
                <td className="px-3 py-3">
                  <span className="mr-2 inline-grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold" style={{ background: person.avatarColor }}>
                    {person.initials}
                  </span>
                  {person.fullName}
                </td>
                <td className="px-3 py-3"><StatusPill tone={person.role === "conducteur" ? "in" : "muted"}>{roleLabel(person.role)}</StatusPill></td>
                <td className="px-3 py-3">{formatHours(hoursInWeek(data.entries.filter((entry) => entry.profileId === person.id), week))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
