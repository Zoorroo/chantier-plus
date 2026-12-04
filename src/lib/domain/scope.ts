import { canViewChantier } from "./permissions";
import type { Activity, Chantier, Membership, Profile, SiteDocument, Task, TimeEntry } from "./types";

export function scopeFor(
  actor: Profile,
  data: {
    chantiers: Chantier[];
    tasks: Task[];
    entries: TimeEntry[];
    activities: Activity[];
    documents: SiteDocument[];
    memberships: Membership[];
  },
) {
  const chantiers = data.chantiers
    .filter((chantier) => canViewChantier(actor, chantier, data.memberships))
    .sort((a, b) => a.listRank - b.listRank || a.name.localeCompare(b.name, "fr"));
  const ids = new Set(chantiers.map((chantier) => chantier.id));
  const internal = actor.role !== "client";
  return {
    chantiers,
    tasks: data.tasks.filter((task) => ids.has(task.chantierId)),
    entries: internal ? data.entries.filter((entry) => ids.has(entry.chantierId)) : [],
    activities: internal
      ? data.activities
          .filter((activity) => ids.has(activity.chantierId))
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      : [],
    documents: data.documents.filter((document) => ids.has(document.chantierId)),
    memberships: data.memberships,
  };
}
