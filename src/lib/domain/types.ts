export const ROLES = ["conducteur", "compagnon", "client"] as const;
export type Role = (typeof ROLES)[number];

export const CHANTIER_STATUSES = [
  "on_track",
  "watch",
  "delayed",
  "reception",
  "permit",
] as const;
export type ChantierStatus = (typeof CHANTIER_STATUSES)[number];

export const TASK_STATUSES = ["done", "planned", "to_confirm", "snag"] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

export const TASK_KINDS = ["task", "snag"] as const;
export type TaskKind = (typeof TASK_KINDS)[number];

export const TONES = ["green", "blue", "amber", "red"] as const;
export type Tone = (typeof TONES)[number];

export type Company = {
  id: string;
  name: string;
  city: string;
};

export type Profile = {
  id: string;
  companyId: string;
  email: string;
  fullName: string;
  firstName: string;
  initials: string;
  role: Role;
  avatarColor: string;
};

export type Chantier = {
  id: string;
  companyId: string;
  name: string;
  clientName: string;
  address: string;
  lots: string;
  projectStart: string;
  projectEnd: string;
  phaseLabel: string;
  phaseStart: string;
  phaseEnd: string;
  phaseColor: string;
  showProgressOnBar: boolean;
  status: ChantierStatus;
  delayDays: number;
  nextStep: string;
  nextStepOn: string | null;
  leadId: string;
  shareToken: string;
  boardGantt: boolean;
  listRank: number;
  createdAt: string;
};

export type Task = {
  id: string;
  chantierId: string;
  lot: string;
  title: string;
  detail: string;
  assigneeId: string | null;
  dueOn: string | null;
  status: TaskStatus;
  kind: TaskKind;
  createdBy: string | null;
  createdAt: string;
  sortOrder: number;
  showOnToday: boolean;
  todayColor: Tone | null;
};

export type Photo = {
  id: string;
  chantierId: string;
  taskId: string | null;
  caption: string;
  palette: number;
  src: string | null;
  storagePath: string | null;
  createdBy: string | null;
  createdAt: string;
};

export type SiteDocument = {
  id: string;
  chantierId: string;
  name: string;
  category: string;
  createdAt: string;
};

export type TimeEntry = {
  id: string;
  companyId: string;
  profileId: string;
  chantierId: string;
  startedAt: string;
  endedAt: string | null;
  hours: number | null;
};

export type Activity = {
  id: string;
  chantierId: string;
  actorId: string | null;
  actorName: string | null;
  body: string;
  tone: Tone;
  createdAt: string;
};

export type Membership = {
  chantierId: string;
  profileId: string;
  relation: "client" | "crew" | "lead";
};

export type Database = {
  company: Company;
  profiles: Profile[];
  chantiers: Chantier[];
  tasks: Task[];
  photos: Photo[];
  documents: SiteDocument[];
  entries: TimeEntry[];
  activities: Activity[];
  memberships: Membership[];
};

export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DomainError";
  }
}
