"use server";

import { randomBytes, randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireUser } from "../lib/auth/current-user";
import { verifyDemoLogin } from "../lib/auth/demo-login";
import { SESSION_COOKIE, signSession } from "../lib/auth/session";
import { getRepository } from "../lib/data/repository";
import { appNowIso } from "../lib/demo";
import { isDemoMode } from "../lib/demo";
import { formatHours } from "../lib/domain/labels";
import { assertAllowed } from "../lib/domain/permissions";
import { nextTaskStatus } from "../lib/domain/progress";
import { planClockIn, planClockOut } from "../lib/domain/time";
import { DomainError, type Activity, type Chantier, type Task } from "../lib/domain/types";
import { createClient } from "../lib/supabase/server";
import {
  clockSchema,
  createChantierSchema,
  createTaskSchema,
  firstIssue,
  loginSchema,
  taskStatusSchema,
} from "../lib/validation/schemas";

export type ActionState = { error?: string };

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

function redirectError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    String((error as { digest: unknown }).digest).startsWith("NEXT_REDIRECT")
  );
}

function failure(error: unknown): string {
  if (redirectError(error)) throw error;
  if (error instanceof DomainError) return error.message;
  console.error(error);
  return "L'opération n'a pas abouti. Réessayez.";
}

function activity(user: { id: string; firstName: string }, chantierId: string, body: string, tone: Activity["tone"]): Activity {
  return {
    id: randomUUID(),
    chantierId,
    actorId: user.id,
    actorName: user.firstName,
    body,
    tone,
    createdAt: new Date().toISOString(),
  };
}

export async function loginAction(formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) redirect("/login?erreur=1");

  if (isDemoMode()) {
    const id = verifyDemoLogin(parsed.data.email, parsed.data.password);
    if (!id) redirect("/login?erreur=1");
    const store = await cookies();
    store.set(SESSION_COOKIE, signSession(id), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 14,
    });
    redirect("/");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) redirect("/login?erreur=1");
  redirect("/");
}

export async function logoutAction() {
  if (!isDemoMode()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  redirect("/login");
}

export async function createChantierAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser();
  const parsed = createChantierSchema.safeParse({
    name: formData.get("name"),
    clientName: formData.get("clientName"),
    address: formData.get("address"),
    lots: formData.get("lots"),
    projectStart: formData.get("projectStart"),
    projectEnd: formData.get("projectEnd"),
    phaseLabel: formData.get("phaseLabel"),
    phaseStart: formData.get("phaseStart"),
    phaseEnd: formData.get("phaseEnd"),
    leadId: formData.get("leadId"),
  });
  if (!parsed.success) return { error: firstIssue(parsed.error) };

  const repo = getRepository();
  try {
    assertAllowed(user, "chantier:create");
    const profiles = await repo.listProfiles();
    const lead = profiles.find((profile) => profile.id === parsed.data.leadId && profile.role !== "client");
    if (!lead || lead.companyId !== user.companyId) {
      return { error: "Choisissez un conducteur de l'entreprise." };
    }
    const existing = await repo.listChantiers();
    const chantier: Chantier = {
      id: randomUUID(),
      companyId: user.companyId,
      ...parsed.data,
      phaseColor: "#2F5BEA",
      showProgressOnBar: false,
      status: "on_track",
      delayDays: 0,
      nextStep: "Installation de chantier",
      nextStepOn: parsed.data.projectStart,
      shareToken: `suivi-${randomBytes(9).toString("base64url")}`,
      boardGantt: false,
      listRank: Math.max(0, ...existing.map((item) => item.listRank)) + 1,
      createdAt: new Date().toISOString(),
    };
    await repo.saveChantier(chantier, activity(user, chantier.id, `a ouvert le chantier · ${chantier.name}`, "blue"));
    revalidatePath("/", "layout");
    redirect(`/chantiers/${chantier.id}`);
  } catch (error) {
    return { error: failure(error) };
  }
}

export async function createTaskAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser();
  const parsed = createTaskSchema.safeParse({
    chantierId: formData.get("chantierId"),
    lot: formData.get("lot"),
    title: formData.get("title"),
    detail: formData.get("detail") ?? "",
    dueOn: formData.get("dueOn") ?? "",
    kind: formData.get("kind"),
  });
  if (!parsed.success) return { error: firstIssue(parsed.error) };

  const repo = getRepository();
  try {
    const [chantiers, memberships] = await Promise.all([repo.listChantiers(), repo.listMemberships()]);
    const chantier = chantiers.find((item) => item.id === parsed.data.chantierId);
    assertAllowed(user, "task:write", { chantier, memberships });
    if (!chantier) return { error: "Chantier introuvable." };

    const file = formData.get("photo");
    let upload: { bytes: Buffer; contentType: string } | null = null;
    let src: string | null = null;
    if (file instanceof File && file.size > 0) {
      if (!IMAGE_TYPES.includes(file.type)) return { error: "Formats acceptés : JPEG, PNG ou WebP." };
      if (file.size > 2 * 1024 * 1024) return { error: "La photo dépasse 2 Mo." };
      const bytes = Buffer.from(await file.arrayBuffer());
      upload = { bytes, contentType: file.type };
      if (isDemoMode()) src = `data:${file.type};base64,${bytes.toString("base64")}`;
    }
    if (parsed.data.kind === "snag" && !upload) {
      return { error: "Joignez une photo à la réserve." };
    }

    const task: Task = {
      id: randomUUID(),
      chantierId: chantier.id,
      lot: parsed.data.lot,
      title: parsed.data.title,
      detail: parsed.data.detail ?? "",
      assigneeId: user.id,
      dueOn: parsed.data.dueOn ? parsed.data.dueOn : null,
      status: parsed.data.kind === "snag" ? "snag" : "planned",
      kind: parsed.data.kind,
      createdBy: user.id,
      createdAt: new Date().toISOString(),
      sortOrder: 1,
      showOnToday: false,
      todayColor: null,
    };
    const verb = task.kind === "snag" ? "a ajouté une réserve" : "a ajouté une tâche";
    await repo.saveTask(task, activity(user, chantier.id, `${verb} · ${chantier.name}`, task.kind === "snag" ? "red" : "blue"));
    if (upload) {
      await repo.savePhoto(
        {
          id: randomUUID(),
          chantierId: chantier.id,
          taskId: task.id,
          caption: task.title,
          palette: 0,
          src,
          storagePath: null,
          createdBy: user.id,
          createdAt: new Date().toISOString(),
        },
        isDemoMode() ? null : upload,
        activity(user, chantier.id, `a ajouté une photo · ${chantier.name}`, "green"),
      );
    }
    revalidatePath("/", "layout");
    redirect(`/chantiers/${chantier.id}?tab=${task.kind === "snag" ? "reserves" : "taches"}`);
  } catch (error) {
    return { error: failure(error) };
  }
}

export async function toggleTaskAction(formData: FormData) {
  const user = await requireUser();
  const parsed = taskStatusSchema.safeParse({ taskId: formData.get("taskId") });
  if (!parsed.success) return;
  const repo = getRepository();
  const [tasks, chantiers, memberships] = await Promise.all([
    repo.listTasks(),
    repo.listChantiers(),
    repo.listMemberships(),
  ]);
  const task = tasks.find((item) => item.id === parsed.data.taskId);
  const chantier = chantiers.find((item) => item.id === task?.chantierId);
  if (!task || !chantier) return;
  assertAllowed(user, "task:write", { chantier, memberships });
  const status = nextTaskStatus(task.status, task.kind);
  const body = status === "done" ? `a terminé « ${task.title} »` : `a rouvert « ${task.title} »`;
  await repo.saveTaskStatus(task.id, status, activity(user, chantier.id, `${body} · ${chantier.name}`, "blue"));
  revalidatePath("/", "layout");
}

export async function clockInAction(formData: FormData) {
  const user = await requireUser();
  const parsed = clockSchema.safeParse({ chantierId: formData.get("chantierId") });
  if (!parsed.success) redirect("/pointage?erreur=chantier");
  const repo = getRepository();
  const [entries, chantiers, memberships] = await Promise.all([
    repo.listEntries(),
    repo.listChantiers(),
    repo.listMemberships(),
  ]);
  const chantier = chantiers.find((item) => item.id === parsed.data.chantierId);
  assertAllowed(user, "time:write", { targetProfileId: user.id });
  assertAllowed(user, "chantier:read", { chantier, memberships });
  if (!chantier) redirect("/pointage?erreur=chantier");
  const entry = planClockIn(entries, {
    id: randomUUID(),
    companyId: user.companyId,
    profileId: user.id,
    chantierId: chantier.id,
    at: appNowIso(),
  });
  await repo.saveEntry(entry, activity(user, chantier.id, `a pointé son arrivée · ${chantier.name}`, "blue"));
  revalidatePath("/", "layout");
}

export async function clockOutAction() {
  const user = await requireUser();
  const repo = getRepository();
  assertAllowed(user, "time:write", { targetProfileId: user.id });
  const [entries, chantiers] = await Promise.all([repo.listEntries(), repo.listChantiers()]);
  const entry = planClockOut(entries, user.id, appNowIso());
  const chantier = chantiers.find((item) => item.id === entry.chantierId);
  await repo.saveClosedEntry(
    entry,
    activity(user, entry.chantierId, `a pointé ${formatHours(entry.hours ?? 0)} · ${chantier?.name ?? "chantier"}`, "blue"),
  );
  revalidatePath("/", "layout");
}

export async function resetDemoAction() {
  const user = await requireUser();
  assertAllowed(user, "demo:reset");
  await getRepository().resetDemo();
  revalidatePath("/", "layout");
  redirect("/reglages?reset=1");
}
