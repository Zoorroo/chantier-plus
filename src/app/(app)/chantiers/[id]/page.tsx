import { ChantierScreen } from "../../../../components/chantier-screen";
import { loadChantier } from "../../../../server/queries";

export const instant = false;

export default async function ChantierPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { id } = await params;
  const { tab } = await searchParams;
  const data = await loadChantier(id);
  return <ChantierScreen data={data} tab={tab} />;
}
