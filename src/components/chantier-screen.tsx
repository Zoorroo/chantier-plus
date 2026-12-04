import Link from "next/link";
import { isoWeek } from "../lib/domain/dates";
import { chantierStatusLabel, chantierStatusTone, formatDateTime, formatHours, formatLongDate } from "../lib/domain/labels";
import { groupTasksByLot } from "../lib/domain/progress";
import { canMutateOperations } from "../lib/domain/permissions";
import type { Photo, Profile, SiteDocument, TimeEntry } from "../lib/domain/types";
import type { loadChantier } from "../server/queries";
import { CreateTaskButton, ShareButton } from "./interactive";
import { TaskRows } from "./task-rows";
import { PageHeader, StatusPill } from "./ui";

type Data = Awaited<ReturnType<typeof loadChantier>>;

const tabs = ["taches", "planning", "photos", "documents", "reserves", "heures"] as const;
type Tab = (typeof tabs)[number];

function asTab(value: string | undefined): Tab {
  return tabs.find((tab) => tab === value) ?? "taches";
}

export function ChantierScreen({ data, tab }: { data: Data; tab?: string }) {
  const current = asTab(tab);
  const { chantier, user, profiles, photos, tasks, documents, entries, today } = data;
  const siteTasks = tasks.filter((task) => task.chantierId === chantier.id);
  const siteDocs = documents.filter((document) => document.chantierId === chantier.id);
  const siteEntries = entries.filter((entry) => entry.chantierId === chantier.id);
  const lead = profiles.find((profile) => profile.id === chantier.leadId);
  const editable = canMutateOperations(user.role);
  const latest = [...photos].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const week = isoWeek(today).week;

  return (
    <>
      <p className="text-[11px] tracking-wide text-muted">Chantiers / {chantier.name} · Données de démonstration</p>
      <PageHeader
        title={
          <span className="inline-flex flex-wrap items-center gap-2">
            {chantier.name}
            <StatusPill tone={chantierStatusTone(chantier.status)}>
              {chantierStatusLabel(chantier.status, chantier.delayDays)}
            </StatusPill>
          </span>
        }
        user={user}
      >
        {user.role === "conducteur" ? <ShareButton token={chantier.shareToken} /> : null}
        {editable ? <CreateTaskButton chantierId={chantier.id} kind="snag" /> : null}
        {editable ? <CreateTaskButton chantierId={chantier.id} kind="task" /> : null}
      </PageHeader>
      <nav className="mb-[18px] flex gap-5 overflow-x-auto border-b border-line text-sm" aria-label="Sections du chantier">
        {[
          ["taches", "Tâches"],
          ["planning", "Planning"],
          ["photos", `Photos (${photos.length})`],
          ["documents", `Documents (${siteDocs.length})`],
          ["reserves", `Réserves (${siteTasks.filter((task) => task.kind === "snag" && task.status !== "done").length})`],
          ["heures", "Heures"],
        ].map(([id, label]) => (
          <Link
            key={id}
            href={`/chantiers/${chantier.id}?tab=${id}`}
            className={`shrink-0 border-b-2 py-2.5 ${current === id ? "border-brand font-semibold text-ink" : "border-transparent text-muted"}`}
          >
            {label}
          </Link>
        ))}
      </nav>
      {current === "taches" ? (
        <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
          <section className="rounded-xl border border-line bg-white px-[18px] py-4">
            {groupTasksByLot(siteTasks).map((group) => (
              <div key={group.lot} className="mb-4 last:mb-0">
                <div className="mb-1 flex items-center justify-between gap-3">
                  <h2 className="font-semibold">Lot {group.lot} — semaine {week}</h2>
                  <span className="text-[11px] text-muted">{group.done} / {group.tasks.length} terminées</span>
                </div>
                <TaskRows tasks={group.tasks} today={today} interactive={editable} />
              </div>
            ))}
          </section>
          <div className="flex flex-col gap-4">
            <PhotoCard photos={latest} />
            <Fiche chantier={chantier} />
          </div>
        </div>
      ) : null}
      {current === "planning" ? (
        <section className="rounded-xl border border-line bg-white p-[18px]">
          <h2 className="font-semibold">{chantier.phaseLabel}</h2>
          <p className="mt-2 text-sm text-muted">
            Du {formatLongDate(chantier.phaseStart)} au {formatLongDate(chantier.phaseEnd)}. Conducteur : {lead?.fullName ?? "—"}.
          </p>
          <p className="mt-4 text-sm">Prochaine étape : {chantier.nextStep}{chantier.nextStepOn ? ` · ${formatLongDate(chantier.nextStepOn)}` : ""}</p>
        </section>
      ) : null}
      {current === "photos" ? (
        <section className="rounded-xl border border-line bg-white p-[18px]">
          {latest.length === 0 ? <p className="text-sm text-muted">Aucune photo pour l’instant.</p> : (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{latest.map((photo) => <ShotTile key={photo.id} photo={photo} />)}</div>
          )}
        </section>
      ) : null}
      {current === "documents" ? <DocumentList documents={siteDocs} /> : null}
      {current === "reserves" ? (
        <section className="rounded-xl border border-line bg-white px-[18px] py-2">
          <TaskRows tasks={siteTasks.filter((task) => task.kind === "snag")} today={today} interactive={editable} />
          {siteTasks.every((task) => task.kind !== "snag") ? <p className="py-4 text-sm text-muted">Aucune réserve.</p> : null}
          <div className="grid grid-cols-3 gap-2 py-3">
            {photos
              .filter((photo) => siteTasks.some((task) => task.kind === "snag" && task.id === photo.taskId))
              .map((photo) => <ShotTile key={photo.id} photo={photo} />)}
          </div>
        </section>
      ) : null}
      {current === "heures" ? <Hours entries={siteEntries} profiles={profiles} /> : null}
    </>
  );
}

function PhotoCard({ photos }: { photos: Photo[] }) {
  const preview = photos.slice(0, 5);
  const extra = photos.length - preview.length;
  return (
    <section className="rounded-xl border border-line bg-white p-[18px]">
      <h2 className="font-semibold">Dernières photos</h2>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {preview.map((photo) => <ShotTile key={photo.id} photo={photo} />)}
        {extra > 0 ? <div className="shot grid place-items-center text-sm text-muted">+ {extra}</div> : null}
      </div>
    </section>
  );
}

function ShotTile({ photo }: { photo: Photo }) {
  return photo.src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={photo.src} alt={photo.caption} className="shot shot-photo object-cover" />
  ) : (
    <div className={`shot shot-${photo.palette}`}><span>{photo.caption}</span></div>
  );
}

function Fiche({ chantier }: { chantier: Data["chantier"] }) {
  const rows = [
    ["Adresse", chantier.address],
    ["Lots", chantier.lots],
    ["Démarrage", formatLongDate(chantier.projectStart)],
    ["Livraison prévue", formatLongDate(chantier.projectEnd)],
    ["Accès client", "Lien de suivi en lecture seule"],
  ];
  return (
    <section className="rounded-xl border border-line bg-white p-[18px]">
      <h2 className="font-semibold">Fiche chantier</h2>
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-[18px] gap-y-2.5 text-[13px]">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-muted">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function DocumentList({ documents }: { documents: SiteDocument[] }) {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-white">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="text-left text-xs text-muted">
            <th className="px-3 py-2.5 font-medium">Document</th>
            <th className="px-3 py-2.5 font-medium">Catégorie</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((document) => (
            <tr key={document.id} className="border-t border-line">
              <td className="px-3 py-3 font-medium">{document.name}</td>
              <td className="px-3 py-3 text-muted">{document.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function Hours({ entries, profiles }: { entries: TimeEntry[]; profiles: Profile[] }) {
  const ordered = [...entries].sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-white">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="text-left text-xs text-muted">
            <th className="px-3 py-2.5 font-medium">Compagnon</th>
            <th className="px-3 py-2.5 font-medium">Début</th>
            <th className="px-3 py-2.5 font-medium">Fin</th>
            <th className="px-3 py-2.5 font-medium">Heures</th>
          </tr>
        </thead>
        <tbody>
          {ordered.map((entry) => (
            <tr key={entry.id} className="border-t border-line">
              <td className="px-3 py-3">{profiles.find((profile) => profile.id === entry.profileId)?.fullName ?? "—"}</td>
              <td className="px-3 py-3">{formatDateTime(entry.startedAt)}</td>
              <td className="px-3 py-3">{entry.endedAt ? formatDateTime(entry.endedAt) : "En cours"}</td>
              <td className="px-3 py-3">{entry.hours === null ? "—" : formatHours(entry.hours)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
