import { logoutAction, resetDemoAction } from "../../../server/actions";
import { loadWorkspace } from "../../../server/queries";
import { btn, PageHeader } from "../../../components/ui";
import { DEMO_PASSWORD } from "../../../lib/auth/demo-login";
import { isDemoMode } from "../../../lib/demo";
import { roleLabel } from "../../../lib/domain/labels";

export const instant = false;

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ reset?: string }> }) {
  const data = await loadWorkspace();
  const { reset } = await searchParams;
  return (
    <>
      <PageHeader title="Réglages" subtitle={data.company.name} user={data.user} />
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-line bg-white p-[18px] text-sm">
          <h2 className="font-display text-base font-semibold">Votre accès</h2>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
            <dt className="text-muted">Nom</dt><dd>{data.user.fullName}</dd>
            <dt className="text-muted">Rôle</dt><dd>{roleLabel(data.user.role)}</dd>
            <dt className="text-muted">E-mail</dt><dd>{data.user.email}</dd>
            <dt className="text-muted">Entreprise</dt><dd>{data.company.name}, {data.company.city}</dd>
          </dl>
          <form action={logoutAction} className="mt-4">
            <button className={btn("ghost")}>Se déconnecter</button>
          </form>
        </section>
        <section className="rounded-xl border border-line bg-white p-[18px] text-sm">
          <h2 className="font-semibold">Démonstration</h2>
          <p className="mt-2 text-muted">
            Bâti Alpes est une PME fictive. Le calendrier de démo est figé au 21 novembre 2025 (semaine 47) pour que les retards et le planning restent lisibles.
          </p>
          <p className="mt-2">Mot de passe des comptes : <strong>{DEMO_PASSWORD}</strong></p>
          {reset ? <p className="mt-3 text-[#027A48]">Les données de démonstration ont été rechargées.</p> : null}
          {isDemoMode() && data.user.role === "conducteur" ? (
            <form action={resetDemoAction} className="mt-4">
              <button className={btn()}>Réinitialiser les données</button>
            </form>
          ) : null}
        </section>
      </div>
    </>
  );
}
