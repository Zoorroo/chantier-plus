import "server-only";
import { notFound } from "next/navigation";
import { requireUser } from "../lib/auth/current-user";
import { getRepository } from "../lib/data/repository";
import { appToday } from "../lib/demo";
import { canViewChantier } from "../lib/domain/permissions";
import { scopeFor } from "../lib/domain/scope";

export async function loadWorkspace() {
  const user = await requireUser();
  const repo = getRepository();
  const [company, profiles, chantiers, memberships, tasks, documents, entries, activities] = await Promise.all([
    repo.getCompany(),
    repo.listProfiles(),
    repo.listChantiers(),
    repo.listMemberships(),
    repo.listTasks(),
    repo.listDocuments(),
    repo.listEntries(),
    repo.listActivities(),
  ]);
  return {
    user,
    company,
    profiles,
    today: appToday(),
    ...scopeFor(user, { chantiers, memberships, tasks, documents, entries, activities }),
  };
}

export async function loadChantier(id: string) {
  const workspace = await loadWorkspace();
  const chantier = workspace.chantiers.find((item) => item.id === id);
  if (!chantier || !canViewChantier(workspace.user, chantier, workspace.memberships)) notFound();
  const photos = await getRepository().listPhotos(id);
  return { ...workspace, chantier, photos };
}
