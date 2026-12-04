import { Gantt } from "../../../components/gantt";
import { PageHeader } from "../../../components/ui";
import { loadWorkspace } from "../../../server/queries";

export const instant = false;

export default async function PlanningPage() {
  const data = await loadWorkspace();
  return (
    <>
      <PageHeader title="Planning" subtitle="Novembre → janvier · Données de démonstration" user={data.user} />
      <section className="rounded-xl border border-line bg-white p-[18px]">
        <Gantt chantiers={data.chantiers} tasks={data.tasks} />
      </section>
    </>
  );
}
