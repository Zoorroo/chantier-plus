import Link from "next/link";
import { TaskRows } from "../../../components/task-rows";
import { PageHeader } from "../../../components/ui";
import { canMutateOperations } from "../../../lib/domain/permissions";
import { isTaskLate } from "../../../lib/domain/progress";
import { loadWorkspace } from "../../../server/queries";

export const instant = false;

const filters = [
  ["ouvertes", "Ouvertes"],
  ["retard", "En retard"],
  ["reserves", "Réserves"],
] as const;

export default async function TasksPage({ searchParams }: { searchParams: Promise<{ filtre?: string; page?: string }> }) {
  const { filtre = "ouvertes", page = "1" } = await searchParams;
  const data = await loadWorkspace();
  const selected = filters.some(([id]) => id === filtre) ? filtre : "ouvertes";
  const filtered = data.tasks
    .filter((task) => {
      if (selected === "retard") return isTaskLate(task, data.today);
      if (selected === "reserves") return task.kind === "snag" && task.status !== "done";
      return task.status !== "done";
    })
    .sort((a, b) => Number(isTaskLate(b, data.today)) - Number(isTaskLate(a, data.today)) || a.title.localeCompare(b.title, "fr"));
  const pageNumber = Math.max(1, Number(page) || 1);
  const pageSize = 20;
  const slice = filtered.slice((pageNumber - 1) * pageSize, pageNumber * pageSize);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const names = new Map(data.chantiers.map((chantier) => [chantier.id, chantier.name]));

  return (
    <>
      <PageHeader title="Tâches" subtitle={`${filtered.length} affichées · Données de démonstration`} user={data.user} />
      <div className="mb-4 flex gap-2">
        {filters.map(([id, label]) => (
          <Link
            key={id}
            href={`/taches?filtre=${id}`}
            className={`rounded-full px-3 py-1.5 text-sm font-semibold ${selected === id ? "bg-brand text-white" : "bg-white text-ink ring-1 ring-line"}`}
          >
            {label}
          </Link>
        ))}
      </div>
      <section className="rounded-xl border border-line bg-white px-[18px] py-2">
        {slice.map((task) => (
          <div key={task.id}>
            <p className="pt-3 text-xs text-muted">{names.get(task.chantierId)}</p>
            <TaskRows tasks={[task]} today={data.today} interactive={canMutateOperations(data.user.role)} />
          </div>
        ))}
        {slice.length === 0 ? <p className="py-6 text-sm text-muted">Rien dans ce filtre.</p> : null}
      </section>
      {pages > 1 ? (
        <p className="mt-4 flex gap-3 text-sm">
          {pageNumber > 1 ? <Link href={`/taches?filtre=${selected}&page=${pageNumber - 1}`}>Page précédente</Link> : null}
          <span className="text-muted">Page {pageNumber} / {pages}</span>
          {pageNumber < pages ? <Link href={`/taches?filtre=${selected}&page=${pageNumber + 1}`}>Page suivante</Link> : null}
        </p>
      ) : null}
    </>
  );
}
