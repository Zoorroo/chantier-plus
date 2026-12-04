import "server-only";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import { shareTokenSchema } from "../validation/schemas";
import type { Activity, Chantier, Database, TaskStatus, TimeEntry } from "../domain/types";
import type { Repository } from "./repository";
import { createSeed } from "./seed";

const filePath = path.join(process.cwd(), ".data", "demo-db.json");

function load(): Database {
  try {
    return JSON.parse(readFileSync(filePath, "utf8")) as Database;
  } catch {
    return createSeed();
  }
}

function save(db: Database) {
  mkdirSync(path.dirname(filePath), { recursive: true });
  const temporary = `${filePath}.tmp`;
  writeFileSync(temporary, JSON.stringify(db));
  renameSync(temporary, filePath);
}

function sharedFrom(db: Database, token: string) {
  if (!shareTokenSchema.safeParse(token).success) return null;
  const chantier = db.chantiers.find((item) => item.shareToken === token);
  if (!chantier) return null;
  const lead = db.profiles.find((profile) => profile.id === chantier.leadId);
  return {
    chantier,
    tasks: db.tasks.filter((task) => task.chantierId === chantier.id),
    photos: db.photos.filter((photo) => photo.chantierId === chantier.id),
    documents: db.documents.filter((document) => document.chantierId === chantier.id),
    lead: lead ? { fullName: lead.fullName, initials: lead.initials, avatarColor: lead.avatarColor } : null,
  };
}

export const demoRepository: Repository = {
  async getCompany() {
    return load().company;
  },
  async listProfiles() {
    return load().profiles;
  },
  async getProfile(id) {
    return load().profiles.find((profile) => profile.id === id) ?? null;
  },
  async listChantiers() {
    return load().chantiers;
  },
  async listMemberships() {
    return load().memberships;
  },
  async listTasks() {
    return load().tasks;
  },
  async listPhotos(chantierId) {
    return load().photos.filter((photo) => photo.chantierId === chantierId);
  },
  async listDocuments() {
    return load().documents;
  },
  async listEntries() {
    return load().entries;
  },
  async listActivities() {
    return load().activities;
  },
  async getSharedView(token) {
    return sharedFrom(load(), token);
  },
  async saveChantier(chantier: Chantier, activity: Activity) {
    const db = load();
    save({ ...db, chantiers: [...db.chantiers, chantier], activities: [activity, ...db.activities] });
  },
  async saveTask(task, activity) {
    const db = load();
    save({ ...db, tasks: [...db.tasks, task], activities: [activity, ...db.activities] });
  },
  async saveTaskStatus(taskId: string, status: TaskStatus, activity: Activity) {
    const db = load();
    save({
      ...db,
      tasks: db.tasks.map((task) => (task.id === taskId ? { ...task, status } : task)),
      activities: [activity, ...db.activities],
    });
  },
  async savePhoto(photo, _file, activity) {
    const db = load();
    save({ ...db, photos: [...db.photos, photo], activities: [activity, ...db.activities] });
  },
  async saveEntry(entry: TimeEntry, activity: Activity) {
    const db = load();
    save({ ...db, entries: [...db.entries, entry], activities: [activity, ...db.activities] });
  },
  async saveClosedEntry(entry, activity) {
    const db = load();
    save({
      ...db,
      entries: db.entries.map((current) => (current.id === entry.id ? entry : current)),
      activities: [activity, ...db.activities],
    });
  },
  async resetDemo() {
    save(createSeed());
  },
};
