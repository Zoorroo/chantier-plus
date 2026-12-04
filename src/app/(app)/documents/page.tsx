import Link from "next/link";
import { PageHeader } from "../../../components/ui";
import { loadWorkspace } from "../../../server/queries";

export const instant = false;

export default async function DocumentsPage() {
  const data = await loadWorkspace();
  const names = new Map(data.chantiers.map((chantier) => [chantier.id, chantier.name]));
  const documents = [...data.documents].sort((a, b) => a.name.localeCompare(b.name, "fr"));
  return (
    <>
      <PageHeader title="Documents" subtitle={`${documents.length} pièces · Données de démonstration`} user={data.user} />
      <section className="overflow-hidden rounded-xl border border-line bg-white">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium text-muted">
              <th className="px-3 py-2.5">Document</th>
              <th className="px-3 py-2.5">Chantier</th>
              <th className="px-3 py-2.5">Catégorie</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((document) => (
              <tr key={document.id} className="border-t border-line">
                <td className="px-3 py-3 font-medium">{document.name}</td>
                <td className="px-3 py-3">
                  <Link href={`/chantiers/${document.chantierId}?tab=documents`}>{names.get(document.chantierId)}</Link>
                </td>
                <td className="px-3 py-3 text-muted">{document.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
