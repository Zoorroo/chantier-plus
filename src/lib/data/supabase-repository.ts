import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { shareTokenSchema } from "../validation/schemas";
import type {
  Activity,
  Chantier,
  Membership,
  Photo,
  Profile,
  SiteDocument,
  Task,
  TimeEntry,
} from "../domain/types";
import { createAdminClient } from "../supabase/admin";
import { createClient } from "../supabase/server";
import type { Repository } from "./repository";

type Row = Record<string, unknown>;

function text(row: Row, key: string): string {
  const value = row[key];
  if (typeof value !== "string") throw new Error(`Colonne ${key} absente.`);
  return value;
}

function nullableText(row: Row, key: string): string | null {
  const value = row[key];
  return typeof value === "string" ? value : null;
}

function mapProfile(row: Row): Profile {
  return {
    id: text(row, "id"),
    companyId: text(row, "company_id"),
    email: text(row, "email"),
    fullName: text(row, "full_name"),
    firstName: text(row, "first_name"),
    initials: text(row, "initials"),
    role: text(row, "role") as Profile["role"],
    avatarColor: text(row, "avatar_color"),
  };
}

function mapChantier(row: Row): Chantier {
  return {
    id: text(row, "id"),
    companyId: text(row, "company_id"),
    name: text(row, "name"),
    clientName: text(row, "client_name"),
    address: text(row, "address"),
    lots: text(row, "lots"),
    projectStart: text(row, "project_start"),
    projectEnd: text(row, "project_end"),
    phaseLabel: text(row, "phase_label"),
    phaseStart: text(row, "phase_start"),
    phaseEnd: text(row, "phase_end"),
    phaseColor: text(row, "phase_color"),
    showProgressOnBar: Boolean(row.show_progress_on_bar),
    status: text(row, "status") as Chantier["status"],
    delayDays: Number(row.delay_days ?? 0),
    nextStep: text(row, "next_step"),
    nextStepOn: nullableText(row, "next_step_on"),
    leadId: text(row, "lead_id"),
    shareToken: text(row, "share_token"),
    boardGantt: Boolean(row.board_gantt),
    listRank: Number(row.list_rank ?? 0),
    createdAt: text(row, "created_at"),
  };
}

function mapTask(row: Row): Task {
  return {
    id: text(row, "id"),
    chantierId: text(row, "chantier_id"),
    lot: text(row, "lot"),
    title: text(row, "title"),
    detail: text(row, "detail"),
    assigneeId: nullableText(row, "assignee_id"),
    dueOn: nullableText(row, "due_on"),
    status: text(row, "status") as Task["status"],
    kind: text(row, "kind") as Task["kind"],
    createdBy: nullableText(row, "created_by"),
    createdAt: text(row, "created_at"),
    sortOrder: Number(row.sort_order ?? 0),
    showOnToday: Boolean(row.show_on_today),
    todayColor: nullableText(row, "today_color") as Task["todayColor"],
  };
}

function mapPhoto(row: Row, src: string | null): Photo {
  return {
    id: text(row, "id"),
    chantierId: text(row, "chantier_id"),
    taskId: nullableText(row, "task_id"),
    caption: text(row, "caption"),
    palette: Number(row.palette ?? 0),
    src,
    storagePath: nullableText(row, "storage_path"),
    createdBy: nullableText(row, "created_by"),
    createdAt: text(row, "created_at"),
  };
}

function mapDocument(row: Row): SiteDocument {
  return {
    id: text(row, "id"),
    chantierId: text(row, "chantier_id"),
    name: text(row, "name"),
    category: text(row, "category"),
    createdAt: text(row, "created_at"),
  };
}

function mapEntry(row: Row): TimeEntry {
  return {
    id: text(row, "id"),
    companyId: text(row, "company_id"),
    profileId: text(row, "profile_id"),
    chantierId: text(row, "chantier_id"),
    startedAt: text(row, "started_at"),
    endedAt: nullableText(row, "ended_at"),
    hours: row.hours === null || row.hours === undefined ? null : Number(row.hours),
  };
}

function mapActivity(row: Row): Activity {
  return {
    id: text(row, "id"),
    chantierId: text(row, "chantier_id"),
    actorId: nullableText(row, "actor_id"),
    actorName: nullableText(row, "actor_name"),
    body: text(row, "body"),
    tone: text(row, "tone") as Activity["tone"],
    createdAt: text(row, "created_at"),
  };
}

function mapMembership(row: Row): Membership {
  return {
    chantierId: text(row, "chantier_id"),
    profileId: text(row, "profile_id"),
    relation: text(row, "relation") as Membership["relation"],
  };
}

async function rowsOf(client: SupabaseClient, table: string, column?: string, value?: string): Promise<Row[]> {
  let query = client.from(table).select("*");
  if (column && value) query = query.eq(column, value);
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []) as Row[];
}

async function insert(client: SupabaseClient, table: string, row: Row) {
  const { error } = await client.from(table).insert(row);
  if (error) throw new Error(error.message);
}

async function signPhotos(client: SupabaseClient, photos: Row[]): Promise<Photo[]> {
  return Promise.all(
    photos.map(async (row) => {
      const storagePath = nullableText(row, "storage_path");
      if (!storagePath) return mapPhoto(row, null);
      const signed = await client.storage.from("chantier-photos").createSignedUrl(storagePath, 60 * 60);
      return mapPhoto(row, signed.data?.signedUrl ?? null);
    }),
  );
}

function chantierRow(chantier: Chantier): Row {
  return {
    id: chantier.id,
    company_id: chantier.companyId,
    name: chantier.name,
    client_name: chantier.clientName,
    address: chantier.address,
    lots: chantier.lots,
    project_start: chantier.projectStart,
    project_end: chantier.projectEnd,
    phase_label: chantier.phaseLabel,
    phase_start: chantier.phaseStart,
    phase_end: chantier.phaseEnd,
    phase_color: chantier.phaseColor,
    show_progress_on_bar: chantier.showProgressOnBar,
    status: chantier.status,
    delay_days: chantier.delayDays,
    next_step: chantier.nextStep,
    next_step_on: chantier.nextStepOn,
    lead_id: chantier.leadId,
    share_token: chantier.shareToken,
    board_gantt: chantier.boardGantt,
    list_rank: chantier.listRank,
    created_at: chantier.createdAt,
  };
}

function taskRow(task: Task): Row {
  return {
    id: task.id,
    chantier_id: task.chantierId,
    lot: task.lot,
    title: task.title,
    detail: task.detail,
    assignee_id: task.assigneeId,
    due_on: task.dueOn,
    status: task.status,
    kind: task.kind,
    created_by: task.createdBy,
    created_at: task.createdAt,
    sort_order: task.sortOrder,
    show_on_today: task.showOnToday,
    today_color: task.todayColor,
  };
}

function extensionFor(contentType: string): string {
  if (contentType === "image/png") return "png";
  if (contentType === "image/webp") return "webp";
  return "jpg";
}

export const supabaseRepository: Repository = {
  async getCompany() {
    const client = await createClient();
    const [row] = await rowsOf(client, "companies");
    if (!row) throw new Error("Entreprise introuvable.");
    return { id: text(row, "id"), name: text(row, "name"), city: text(row, "city") };
  },
  async listProfiles() {
    return (await rowsOf(await createClient(), "profiles")).map(mapProfile);
  },
  async getProfile(id) {
    const client = await createClient();
    const { data, error } = await client.from("profiles").select("*").eq("id", id).maybeSingle();
    if (error) throw new Error(error.message);
    return data ? mapProfile(data as Row) : null;
  },
  async listChantiers() {
    return (await rowsOf(await createClient(), "chantiers")).map(mapChantier);
  },
  async listMemberships() {
    return (await rowsOf(await createClient(), "memberships")).map(mapMembership);
  },
  async listTasks() {
    return (await rowsOf(await createClient(), "tasks")).map(mapTask);
  },
  async listPhotos(chantierId) {
    const client = await createClient();
    return signPhotos(client, await rowsOf(client, "photos", "chantier_id", chantierId));
  },
  async listDocuments() {
    return (await rowsOf(await createClient(), "documents")).map(mapDocument);
  },
  async listEntries() {
    return (await rowsOf(await createClient(), "time_entries")).map(mapEntry);
  },
  async listActivities() {
    return (await rowsOf(await createClient(), "activities")).map(mapActivity);
  },
  async getSharedView(token) {
    if (!shareTokenSchema.safeParse(token).success) return null;
    const admin = createAdminClient();
    const { data, error } = await admin.from("chantiers").select("*").eq("share_token", token).maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) return null;
    const chantier = mapChantier(data as Row);
    const [taskRows, photoRows, documentRows, leadResult] = await Promise.all([
      rowsOf(admin, "tasks", "chantier_id", chantier.id),
      rowsOf(admin, "photos", "chantier_id", chantier.id),
      rowsOf(admin, "documents", "chantier_id", chantier.id),
      admin.from("profiles").select("full_name, initials, avatar_color").eq("id", chantier.leadId).maybeSingle(),
    ]);
    const leadRow = leadResult.data as Row | null;
    return {
      chantier,
      tasks: taskRows.map(mapTask),
      photos: await signPhotos(admin, photoRows),
      documents: documentRows.map(mapDocument),
      lead: leadRow
        ? {
            fullName: text(leadRow, "full_name"),
            initials: text(leadRow, "initials"),
            avatarColor: text(leadRow, "avatar_color"),
          }
        : null,
    };
  },
  async saveChantier(chantier, activity) {
    const client = await createClient();
    await insert(client, "chantiers", chantierRow(chantier));
    await insert(client, "activities", activityRow(activity));
  },
  async saveTask(task, activity) {
    const client = await createClient();
    await insert(client, "tasks", taskRow(task));
    await insert(client, "activities", activityRow(activity));
  },
  async saveTaskStatus(taskId, status, activity) {
    const client = await createClient();
    const { error } = await client.from("tasks").update({ status }).eq("id", taskId);
    if (error) throw new Error(error.message);
    await insert(client, "activities", activityRow(activity));
  },
  async savePhoto(photo, file, activity) {
    const client = await createClient();
    let storagePath: string | null = null;
    if (file) {
      storagePath = `${photo.chantierId}/${photo.id}.${extensionFor(file.contentType)}`;
      const uploaded = await client.storage.from("chantier-photos").upload(storagePath, file.bytes, {
        contentType: file.contentType,
        upsert: false,
      });
      if (uploaded.error) throw new Error(uploaded.error.message);
    }
    await insert(client, "photos", {
      id: photo.id,
      chantier_id: photo.chantierId,
      task_id: photo.taskId,
      caption: photo.caption,
      palette: photo.palette,
      storage_path: storagePath,
      created_by: photo.createdBy,
      created_at: photo.createdAt,
    });
    await insert(client, "activities", activityRow(activity));
  },
  async saveEntry(entry, activity) {
    const client = await createClient();
    await insert(client, "time_entries", entryRow(entry));
    await insert(client, "activities", activityRow(activity));
  },
  async saveClosedEntry(entry, activity) {
    const client = await createClient();
    const { error } = await client
      .from("time_entries")
      .update({ ended_at: entry.endedAt, hours: entry.hours })
      .eq("id", entry.id);
    if (error) throw new Error(error.message);
    await insert(client, "activities", activityRow(activity));
  },
  async resetDemo() {
    throw new Error("La réinitialisation n'existe qu'en mode démo.");
  },
};

function activityRow(activity: Activity): Row {
  return {
    id: activity.id,
    chantier_id: activity.chantierId,
    actor_id: activity.actorId,
    actor_name: activity.actorName,
    body: activity.body,
    tone: activity.tone,
    created_at: activity.createdAt,
  };
}

function entryRow(entry: TimeEntry): Row {
  return {
    id: entry.id,
    company_id: entry.companyId,
    profile_id: entry.profileId,
    chantier_id: entry.chantierId,
    started_at: entry.startedAt,
    ended_at: entry.endedAt,
    hours: entry.hours,
  };
}
