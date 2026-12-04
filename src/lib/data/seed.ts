import { addDays, DEMO_TODAY } from "../domain/dates";
import { isTaskLate } from "../domain/progress";
import type { Activity, Chantier, Database, Photo, SiteDocument, Task, TimeEntry } from "../domain/types";
import {
  ACTIVITIES,
  COMPANY_ID,
  HERO_TASKS,
  LATE_TITLES,
  PEOPLE,
  PHOTO_CAPTIONS,
  SITES,
  SNAG_TITLES,
  TASK_TITLES,
  TILLEULS_DOCUMENTS,
  personId,
  siteId,
  type PersonKey,
  type SiteKey,
  type SiteSpec,
} from "./catalog";

const CREATED_AT = "2025-11-01T08:00:00.000Z";

function sequenceId(prefix: string, n: number): string {
  return `${prefix}-0000-4000-8000-${n.toString(16).padStart(12, "0")}`;
}

function span(start: string, hours: number): { startedAt: string; endedAt: string; hours: number } {
  return {
    startedAt: start,
    endedAt: new Date(Date.parse(start) + Math.round(hours * 3_600_000)).toISOString(),
    hours,
  };
}

function fillerLot(index: number): string {
  const lots = ["Charpente", "Couverture", "Logistique", "Installations", "Finitions"];
  return lots[index % lots.length] ?? "Logistique";
}

export function createSeed(): Database {
  const profiles = PEOPLE.map((person) => ({
    id: personId(person.key),
    companyId: COMPANY_ID,
    email: person.email,
    fullName: person.fullName,
    firstName: person.firstName,
    initials: person.initials,
    role: person.role,
    avatarColor: person.avatarColor,
  }));

  const chantiers: Chantier[] = SITES.map((site) => ({
    id: siteId(site.key),
    companyId: COMPANY_ID,
    name: site.name,
    clientName: site.clientName,
    address: site.address,
    lots: site.lots,
    projectStart: site.projectStart,
    projectEnd: site.projectEnd,
    phaseLabel: site.phaseLabel,
    phaseStart: site.phaseStart,
    phaseEnd: site.phaseEnd,
    phaseColor: site.phaseColor,
    showProgressOnBar: site.showProgressOnBar,
    status: site.status,
    delayDays: site.delayDays,
    nextStep: site.nextStep,
    nextStepOn: site.nextStepOn,
    leadId: personId(site.lead),
    shareToken: site.shareToken,
    boardGantt: site.boardGantt,
    listRank: site.listRank,
    createdAt: CREATED_AT,
  }));

  let taskCounter = 0;
  const tasks: Task[] = [];
  const heroBySite = new Map<SiteKey, Task[]>();

  for (const hero of HERO_TASKS) {
    taskCounter += 1;
    const task: Task = {
      id: sequenceId("c1000000", taskCounter),
      chantierId: siteId(hero.site),
      lot: hero.lot,
      title: hero.title,
      detail: hero.detail,
      assigneeId: hero.assignee ? personId(hero.assignee) : null,
      dueOn: hero.dueOn,
      status: hero.status,
      kind: hero.kind,
      createdBy: personId(hero.createdBy),
      createdAt: CREATED_AT,
      sortOrder: hero.sortOrder,
      showOnToday: hero.showOnToday,
      todayColor: hero.todayColor,
    };
    tasks.push(task);
    const bucket = heroBySite.get(hero.site) ?? [];
    bucket.push(task);
    heroBySite.set(hero.site, bucket);
  }

  let snagCursor = 0;
  let lateCursor = 0;
  let titleCursor = 0;
  const lateDue: Partial<Record<SiteKey, string>> = {
    bouvier: "2025-11-18",
    prebilly: "2025-11-20",
    hangar: "2025-11-16",
  };

  for (const site of SITES) {
    const heroes = heroBySite.get(site.key) ?? [];
    const haveDone = heroes.filter((task) => task.status === "done").length;
    const haveOpen = heroes.filter((task) => task.status !== "done").length;
    const haveSnags = heroes.filter((task) => task.kind === "snag" && task.status !== "done").length;
    const haveLate = heroes.filter((task) => isTaskLate(task, DEMO_TODAY)).length;
    const needDone = site.done - haveDone;
    const needSnags = site.snags - haveSnags;
    const needLate = site.late - haveLate;
    const needOpen = site.open - haveOpen - needSnags - needLate;
    if (needDone < 0 || needSnags < 0 || needLate < 0 || needOpen < 0) {
      throw new Error(`Quota de tâches incohérent pour ${site.key}`);
    }

    const push = (partial: Omit<Task, "id" | "chantierId" | "createdAt" | "createdBy"> & { createdBy?: PersonKey }) => {
      taskCounter += 1;
      tasks.push({
        id: sequenceId("c1000000", taskCounter),
        chantierId: siteId(site.key),
        createdAt: CREATED_AT,
        createdBy: personId(partial.createdBy ?? "camille"),
        lot: partial.lot,
        title: partial.title,
        detail: partial.detail,
        assigneeId: partial.assigneeId,
        dueOn: partial.dueOn,
        status: partial.status,
        kind: partial.kind,
        sortOrder: partial.sortOrder,
        showOnToday: partial.showOnToday,
        todayColor: partial.todayColor,
      });
    };

    for (let index = 0; index < needDone; index += 1) {
      titleCursor += 1;
      push({
        lot: fillerLot(index),
        title: TASK_TITLES[titleCursor % TASK_TITLES.length] ?? "Tâche de chantier",
        detail: `Terminé · lot ${fillerLot(index).toLowerCase()}`,
        assigneeId: personId(PEOPLE[(index + 2) % 14]!.key),
        dueOn: "2025-11-10",
        status: "done",
        kind: "task",
        sortOrder: 100 + index,
        showOnToday: false,
        todayColor: null,
      });
    }

    for (let index = 0; index < needSnags; index += 1) {
      const title = SNAG_TITLES[snagCursor] ?? `Réserve ${snagCursor + 1}`;
      snagCursor += 1;
      push({
        lot: "Réserves",
        title,
        detail: "À lever avant réception",
        assigneeId: personId(site.lead),
        dueOn: null,
        status: "snag",
        kind: "snag",
        sortOrder: 300 + index,
        showOnToday: false,
        todayColor: null,
      });
    }

    for (let index = 0; index < needLate; index += 1) {
      const title = LATE_TITLES[lateCursor] ?? `Tâche en retard ${lateCursor + 1}`;
      lateCursor += 1;
      push({
        lot: fillerLot(index + 1),
        title,
        detail: "Échéance dépassée",
        assigneeId: personId(site.lead),
        dueOn: lateDue[site.key] ?? "2025-11-18",
        status: "planned",
        kind: "task",
        sortOrder: 200 + index,
        showOnToday: false,
        todayColor: null,
      });
    }

    for (let index = 0; index < needOpen; index += 1) {
      titleCursor += 1;
      push({
        lot: fillerLot(index + 2),
        title: TASK_TITLES[titleCursor % TASK_TITLES.length] ?? "Tâche ouverte",
        detail: "Planifiée sur la semaine à venir",
        assigneeId: personId(PEOPLE[(index + 3) % 14]!.key),
        dueOn: addDays("2025-11-22", index % 40),
        status: "planned",
        kind: "task",
        sortOrder: 400 + index,
        showOnToday: false,
        todayColor: null,
      });
    }
  }

  const snagTask = tasks.find((task) => task.title.startsWith("Lever réserve"));
  let photoCounter = 0;
  const photos: Photo[] = [];
  const pushPhoto = (site: SiteKey, caption: string, at: string, taskId: string | null, palette: number, author: PersonKey) => {
    photoCounter += 1;
    photos.push({
      id: sequenceId("d1000000", photoCounter),
      chantierId: siteId(site),
      taskId,
      caption,
      palette,
      src: null,
      storagePath: null,
      createdBy: personId(author),
      createdAt: at,
    });
  };

  PHOTO_CAPTIONS.forEach((caption, index) => {
    const minute = String(50 - index * 5).padStart(2, "0");
    pushPhoto("tilleuls", caption, `2025-11-21T10:${minute}:00.000Z`, null, index, "marc");
  });
  for (let index = 0; index < 42; index += 1) {
    pushPhoto(
      "tilleuls",
      `Suivi de chantier ${index + 1}`,
      `2025-11-${String(10 + (index % 10)).padStart(2, "0")}T09:00:00.000Z`,
      null,
      index % 5,
      "marc",
    );
  }
  pushPhoto("tilleuls", "Joint de dilatation", "2025-11-20T16:00:00.000Z", snagTask?.id ?? null, 1, "ines");

  const perretCaptions = ["Façade", "Menuiseries", "Toiture", "Cuisine", "Salle d'eau", "Jardin"];
  perretCaptions.forEach((caption, index) => {
    pushPhoto("perret", caption, `2025-11-21T09:${String(30 - index).padStart(2, "0")}:00.000Z`, null, index % 5, "yanis");
  });
  for (let index = 0; index < 4; index += 1) pushPhoto("arve", `Réception ${index + 1}`, `2025-11-21T08:${String(10 + index).padStart(2, "0")}:00.000Z`, null, index, "ines");
  for (let index = 0; index < 3; index += 1) pushPhoto("seynod", `Zone confinée ${index + 1}`, `2025-11-19T08:00:00.000Z`, null, index, "ines");
  for (let index = 0; index < 2; index += 1) pushPhoto("bouvier", `Charpente ${index + 1}`, `2025-11-18T08:00:00.000Z`, null, index, "marc");

  let docCounter = 0;
  const documents: SiteDocument[] = TILLEULS_DOCUMENTS.map(([name, category], index) => {
    docCounter += 1;
    return {
      id: sequenceId("e1000000", docCounter),
      chantierId: siteId("tilleuls"),
      name,
      category,
      createdAt: `2025-10-${String(5 + (index % 20)).padStart(2, "0")}T08:00:00.000Z`,
    };
  });
  for (const site of SITES) {
    if (site.key === "tilleuls") continue;
    docCounter += 1;
    documents.push({
      id: sequenceId("e1000000", docCounter),
      chantierId: siteId(site.key),
      name: `Planning ${site.name}`,
      category: "Administratif",
      createdAt: CREATED_AT,
    });
  }

  let entryCounter = 0;
  const entries: TimeEntry[] = [];
  for (const person of PEOPLE) {
    if (person.hours <= 0) continue;
    entryCounter += 1;
    const main = span("2025-11-20T06:30:00.000Z", person.hours);
    entries.push({
      id: sequenceId("f1000000", entryCounter),
      companyId: COMPANY_ID,
      profileId: personId(person.key),
      chantierId: siteId(person.homeSite),
      ...main,
    });
    if (person.extraHours) {
      entryCounter += 1;
      const extra = span("2025-11-19T06:30:00.000Z", person.extraHours.hours);
      entries.push({
        id: sequenceId("f1000000", entryCounter),
        companyId: COMPANY_ID,
        profileId: personId(person.key),
        chantierId: siteId(person.extraHours.site),
        ...extra,
      });
    }
  }

  const activities: Activity[] = ACTIVITIES.map((activity, index) => ({
    id: sequenceId("f2000000", index + 1),
    chantierId: siteId(activity.site),
    actorId: activity.actor ? personId(activity.actor) : null,
    actorName: activity.actor ? PEOPLE.find((person) => person.key === activity.actor)?.firstName ?? null : null,
    body: activity.body,
    tone: activity.tone,
    createdAt: activity.at,
  }));

  return {
    company: { id: COMPANY_ID, name: "Bâti Alpes", city: "Annecy" },
    profiles,
    chantiers,
    tasks,
    photos,
    documents,
    entries,
    activities,
    memberships: [
      {
        chantierId: siteId("tilleuls"),
        profileId: personId("claire"),
        relation: "client",
      },
    ],
  };
}

export function findSite(db: Database, key: SiteKey): Chantier {
  const chantier = db.chantiers.find((item) => item.id === siteId(key));
  if (!chantier) throw new Error(`Chantier introuvable : ${key}`);
  return chantier;
}

export function quotaOf(site: SiteSpec): { done: number; open: number } {
  return { done: site.done, open: site.open };
}
