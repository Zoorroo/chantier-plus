import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-display text-3xl font-semibold">Page introuvable</p>
        <p className="mt-2 text-sm text-muted">Ce chantier ou ce lien n’existe pas.</p>
        <Link href="/" className="mt-4 inline-block font-semibold text-brand">Retour au tableau de bord</Link>
      </div>
    </main>
  );
}
