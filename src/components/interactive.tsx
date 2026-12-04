"use client";

import { useActionState, useRef, useState } from "react";
import { createChantierAction, createTaskAction, type ActionState } from "../server/actions";
import { btn } from "./ui";

const initial: ActionState = {};

export function CreateChantierButton({
  leads,
  today,
  currentLeadId,
  compact = false,
}: {
  leads: { id: string; fullName: string }[];
  today: string;
  currentLeadId: string;
  compact?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [state, action, pending] = useActionState(createChantierAction, initial);
  return (
    <>
      <button type="button" className={`${btn()} ${compact ? "hidden md:inline-flex" : ""}`} onClick={() => dialog.current?.showModal()}>
        + Nouveau chantier
      </button>
      <dialog ref={dialog} aria-labelledby="nouveau-chantier">
        <form action={action} className="w-[min(560px,calc(100vw-2rem))] space-y-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <h2 id="nouveau-chantier" className="font-display text-lg font-semibold text-ink">Nouveau chantier</h2>
            <button type="button" className="text-sm text-muted" onClick={() => dialog.current?.close()}>Fermer</button>
          </div>
          {state.error ? <p className="text-sm text-danger">{state.error}</p> : null}
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="field sm:col-span-2">Nom<input name="name" required minLength={3} /></label>
            <label className="field">Client<input name="clientName" required minLength={2} /></label>
            <label className="field">Lots<input name="lots" required defaultValue="Gros œuvre" /></label>
            <label className="field sm:col-span-2">Adresse<input name="address" required minLength={5} /></label>
            <label className="field">Début du chantier<input name="projectStart" type="date" required defaultValue={today} /></label>
            <label className="field">Livraison<input name="projectEnd" type="date" required defaultValue="2026-06-30" /></label>
            <label className="field sm:col-span-2">Phase<input name="phaseLabel" required defaultValue="Gros œuvre" /></label>
            <label className="field">Début de phase<input name="phaseStart" type="date" required defaultValue={today} /></label>
            <label className="field">Fin de phase<input name="phaseEnd" type="date" required defaultValue="2026-01-31" /></label>
            <label className="field sm:col-span-2">
              Conducteur
              <select name="leadId" defaultValue={currentLeadId}>
                {leads.map((lead) => (
                  <option key={lead.id} value={lead.id}>{lead.fullName}</option>
                ))}
              </select>
            </label>
          </div>
          <button className={`${btn()} w-full`} disabled={pending}>{pending ? "Enregistrement…" : "Enregistrer le chantier"}</button>
        </form>
      </dialog>
    </>
  );
}

export function CreateTaskButton({ chantierId, kind }: { chantierId: string; kind: "task" | "snag" }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [state, action, pending] = useActionState(createTaskAction, initial);
  const snag = kind === "snag";
  return (
    <>
      <button type="button" className={snag ? btn("ghost") : btn()} onClick={() => dialog.current?.showModal()}>
        {snag ? "Réserve" : "+ Tâche"}
      </button>
      <dialog ref={dialog} aria-labelledby={snag ? "nouvelle-reserve" : "nouvelle-tache"}>
        <form action={action} className="w-[min(480px,calc(100vw-2rem))] space-y-3 p-5">
          <h2 id={snag ? "nouvelle-reserve" : "nouvelle-tache"} className="font-display text-lg font-semibold">
            {snag ? "Nouvelle réserve" : "Nouvelle tâche"}
          </h2>
          {state.error ? <p className="text-sm text-danger">{state.error}</p> : null}
          <input type="hidden" name="chantierId" value={chantierId} />
          <input type="hidden" name="kind" value={kind} />
          <label className="field">Titre<input name="title" required minLength={3} /></label>
          <label className="field">Lot<input name="lot" required defaultValue={snag ? "Réserves" : "Gros œuvre"} /></label>
          <label className="field">Détail<textarea name="detail" rows={2} /></label>
          {snag ? null : (
            <label className="field">Échéance<input name="dueOn" type="date" defaultValue="2025-11-28" /></label>
          )}
          <label className="field">
            Photo{snag ? "" : " (facultative)"}
            <input name="photo" type="file" accept="image/jpeg,image/png,image/webp" required={snag} />
          </label>
          <div className="flex justify-end gap-2">
            <button type="button" className={btn("ghost")} onClick={() => dialog.current?.close()}>Annuler</button>
            <button className={btn()} disabled={pending}>{snag ? "Ajouter la réserve" : "Ajouter la tâche"}</button>
          </div>
        </form>
      </dialog>
    </>
  );
}

export function ShareButton({ token }: { token: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={`${btn("ghost")} hidden sm:inline-flex`}
      onClick={async () => {
        const url = `${window.location.origin}/suivi/${token}`;
        await navigator.clipboard.writeText(url);
        setCopied(true);
      }}
    >
      {copied ? "Lien copié" : "Partager au client"}
    </button>
  );
}
