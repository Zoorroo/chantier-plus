import { NextResponse } from "next/server";
import { getOptionalUser } from "../../../../lib/auth/current-user";
import { getRepository } from "../../../../lib/data/repository";
import { chantierStatusLabel, chantiersToCsv, formatShortDate } from "../../../../lib/domain/labels";
import { canExport, canViewChantier } from "../../../../lib/domain/permissions";
import { progressPercent } from "../../../../lib/domain/progress";

export async function GET() {
  const user = await getOptionalUser();
  if (!user || !canExport(user.role)) {
    return new NextResponse("Export réservé au conducteur de travaux.", { status: 403 });
  }
  const repo = getRepository();
  const [chantiers, tasks, profiles, memberships] = await Promise.all([
    repo.listChantiers(),
    repo.listTasks(),
    repo.listProfiles(),
    repo.listMemberships(),
  ]);
  const names = new Map(profiles.map((profile) => [profile.id, profile.fullName]));
  const visible = chantiers
    .filter((chantier) => canViewChantier(user, chantier, memberships))
    .sort((a, b) => a.listRank - b.listRank);
  const csv = chantiersToCsv(
    visible.map((chantier) => ({
      name: chantier.name,
      clientName: chantier.clientName,
      lead: names.get(chantier.leadId) ?? "",
      progress: progressPercent(tasks.filter((task) => task.chantierId === chantier.id)),
      status: chantierStatusLabel(chantier.status, chantier.delayDays),
      nextStep: chantier.nextStepOn ? `${chantier.nextStep} · ${formatShortDate(chantier.nextStepOn)}` : chantier.nextStep,
    })),
  );
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=chantiers.csv",
    },
  });
}
