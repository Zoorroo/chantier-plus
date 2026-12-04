import "server-only";
import type { Activity, Chantier, Company, Membership, Photo, Profile, SiteDocument, Task, TaskStatus, TimeEntry } from "../domain/types";
import { isDemoMode } from "../demo";
import { demoRepository } from "./demo-repository";
import { supabaseRepository } from "./supabase-repository";

export type SharedView = {
  chantier: Chantier;
  tasks: Task[];
  photos: Photo[];
  documents: SiteDocument[];
  lead: Pick<Profile, "fullName" | "initials" | "avatarColor"> | null;
};

export type Repository = {
  getCompany(): Promise<Company>;
  listProfiles(): Promise<Profile[]>;
  getProfile(id: string): Promise<Profile | null>;
  listChantiers(): Promise<Chantier[]>;
  listMemberships(): Promise<Membership[]>;
  listTasks(): Promise<Task[]>;
  listPhotos(chantierId: string): Promise<Photo[]>;
  listDocuments(): Promise<SiteDocument[]>;
  listEntries(): Promise<TimeEntry[]>;
  listActivities(): Promise<Activity[]>;
  getSharedView(token: string): Promise<SharedView | null>;
  saveChantier(chantier: Chantier, activity: Activity): Promise<void>;
  saveTask(task: Task, activity: Activity): Promise<void>;
  saveTaskStatus(taskId: string, status: TaskStatus, activity: Activity): Promise<void>;
  savePhoto(photo: Photo, file: { bytes: Buffer; contentType: string } | null, activity: Activity): Promise<void>;
  saveEntry(entry: TimeEntry, activity: Activity): Promise<void>;
  saveClosedEntry(entry: TimeEntry, activity: Activity): Promise<void>;
  resetDemo(): Promise<void>;
};

export function getRepository(): Repository {
  return isDemoMode() ? demoRepository : supabaseRepository;
}
