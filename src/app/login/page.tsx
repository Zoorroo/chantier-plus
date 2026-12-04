import { Suspense } from "react";
import { redirect } from "next/navigation";
import { loginAction } from "../../server/actions";
import { getOptionalUser } from "../../lib/auth/current-user";
import { DEMO_PASSWORD, DEMO_SHORTCUTS } from "../../lib/auth/demo-login";
import { PEOPLE } from "../../lib/data/catalog";
import { btn } from "../../components/ui";

export const instant = false;

export default function LoginPage({ searchParams }: { searchParams: Promise<{ erreur?: string }> }) {
  return (
    <Suspense fallback={<main className="min-h-screen bg-canvas" />}>
      <LoginScreen searchParams={searchParams} />
    </Suspense>
  );
}

async function LoginScreen({ searchParams }: { searchParams: Promise<{ erreur?: string }> }) {
  const existing = await getOptionalUser();
  if (existing) redirect("/");
  const { erreur } = await searchParams;

  return (
    <main className="grid min-h-screen lg:grid-cols-[420px_1fr]">
      <section className="flex flex-col justify-between bg-sidebar px-8 py-10 text-[#C9D2E3]">
        <p className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
          <span className="grid h-7 w-7 place-items-center rounded-[7px] bg-gradient-to-br from-brand to-[#5B8DEF]">C</span>
          Chantier+
        </p>
        <div>
          <h1 className="font-display text-3xl font-semibold text-white">Une source de vérité par chantier.</h1>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Retards vus trop tard, heures ressaisies le vendredi, réserves oubliées à la réception. Bâti Alpes, PME fictive de 14 compagnons, suit ses chantiers ici.
          </p>
        </div>
        <p className="text-xs text-[#7383a3]">Projet portfolio · entreprise fictive</p>
      </section>
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <h2 className="font-display text-2xl font-semibold">Connexion</h2>
          <p className="mt-1 text-sm text-muted">Mot de passe de démonstration : {DEMO_PASSWORD}</p>
          {erreur ? <p className="mt-4 rounded-lg bg-[#FEF3F2] px-3 py-2 text-sm text-[#B42318]">Identifiants incorrects.</p> : null}
          <form action={loginAction} className="mt-6 space-y-3">
            <label className="field">Adresse e-mail<input name="email" type="email" autoComplete="username" required defaultValue="camille.bernard@chantierplus.demo" /></label>
            <label className="field">Mot de passe<input name="password" type="password" autoComplete="current-password" required defaultValue={DEMO_PASSWORD} /></label>
            <button className={`${btn()} w-full`}>Se connecter</button>
          </form>
          <div className="mt-6 space-y-2">
            {DEMO_SHORTCUTS.map((shortcut) => {
              const person = PEOPLE.find((item) => item.key === shortcut.key);
              if (!person) return null;
              return (
                <form key={shortcut.key} action={loginAction}>
                  <input type="hidden" name="email" value={person.email} />
                  <input type="hidden" name="password" value={DEMO_PASSWORD} />
                  <button className={`${btn("ghost")} w-full justify-between`}>
                    <span>{person.fullName}</span>
                    <span className="font-normal text-muted">{shortcut.blurb}</span>
                  </button>
                </form>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
