import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRepository } from "../../../lib/data/repository";
import { appToday } from "../../../lib/demo";
import { chantierStatusLabel, chantierStatusTone, formatLongDate } from "../../../lib/domain/labels";
import { progressPercent } from "../../../lib/domain/progress";
import { DemoRibbon, PageHeader, ProgressMeter, StatusPill } from "../../../components/ui";
import { TaskRows } from "../../../components/task-rows";

export const instant = false;

export const metadata: Metadata = { title: "Suivi client" };

export default async function SharePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const view = await getRepository().getSharedView(decodeURIComponent(token));
  if (!view) notFound();
  const progress = progressPercent(view.tasks);
  const photos = [...view.photos].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6);

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-6 pb-24 md:px-8">
      <p className="mb-2 text-sm font-semibold text-brand">Chantier+ · lecture seule</p>
      <PageHeader
        eyebrow="Suivi partagé par Bâti Alpes"
        title={
          <span className="inline-flex flex-wrap items-center gap-2">
            {view.chantier.name}
            <StatusPill tone={chantierStatusTone(view.chantier.status)}>
              {chantierStatusLabel(view.chantier.status, view.chantier.delayDays)}
            </StatusPill>
          </span>
        }
        subtitle="Ce lien ne permet aucune modification."
      />
      <section className="mb-4 rounded-xl border border-line bg-white p-[18px]">
        <p className="text-sm text-muted">Avancement</p>
        <div className="mt-2 text-sm"><ProgressMeter value={progress} /></div>
        <p className="mt-3 text-sm">Prochaine étape : {view.chantier.nextStep}{view.chantier.nextStepOn ? ` · ${formatLongDate(view.chantier.nextStepOn)}` : ""}</p>
        <p className="mt-1 text-sm text-muted">Conducteur : {view.lead?.fullName ?? "—"} · {view.chantier.address}</p>
      </section>
      <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
        <section className="rounded-xl border border-line bg-white px-[18px] py-3">
          <h2 className="py-2 font-semibold">Tâches</h2>
          <TaskRows tasks={view.tasks.filter((task) => task.sortOrder < 100).slice(0, 12)} today={appToday()} interactive={false} />
        </section>
        <section className="rounded-xl border border-line bg-white p-[18px]">
          <h2 className="font-semibold">Photos</h2>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {photos.map((photo) => (
              photo.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={photo.id} src={photo.src} alt={photo.caption} className="shot shot-photo object-cover" />
              ) : (
                <div key={photo.id} className={`shot shot-${photo.palette}`}><span>{photo.caption}</span></div>
              )
            ))}
          </div>
        </section>
      </div>
      <DemoRibbon />
    </main>
  );
}
