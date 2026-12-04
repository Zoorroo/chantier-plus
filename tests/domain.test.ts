import { describe, expect, it } from "vitest";
import { personId, siteId } from "../src/lib/data/catalog";
import { createSeed } from "../src/lib/data/seed";
import { DEMO_TODAY, ganttColumns, isoWeek, PLAN_START } from "../src/lib/domain/dates";
import { dashboardKpis } from "../src/lib/domain/kpis";
import { chantierStatusLabel, chantiersToCsv, formatHours, taskStatusLabel } from "../src/lib/domain/labels";
import { assertAllowed, canViewChantier } from "../src/lib/domain/permissions";
import { countOpenTasks, groupTasksByLot, isTaskLate, progressPercent } from "../src/lib/domain/progress";
import { hoursBetween, planClockIn, planClockOut } from "../src/lib/domain/time";
import { DomainError } from "../src/lib/domain/types";

const seed = createSeed();

describe("calendrier de démonstration", () => {
  it("place le 21 novembre 2025 en semaine 47", () => {
    expect(isoWeek(DEMO_TODAY)).toEqual({ year: 2025, week: 47 });
  });

  it("aligne les barres du planning sur la maquette", () => {
    const expected: Record<string, string> = {
      "Résidence Les Tilleuls": "2 / 9",
      "Maison Perret": "3 / 7",
      "Bureaux Arve": "2 / 5",
      "École de Seynod": "5 / 12",
      "Chalet Bouvier": "6 / 11",
      "Atelier Fontaine": "8 / 12",
    };
    for (const [name, gridColumn] of Object.entries(expected)) {
      const chantier = seed.chantiers.find((item) => item.name === name);
      expect(chantier, name).toBeTruthy();
      expect(ganttColumns(chantier!.phaseStart, chantier!.phaseEnd, PLAN_START, 10)?.gridColumn).toBe(gridColumn);
    }
  });
});

describe("jeu de données", () => {
  it("reproduit les indicateurs du tableau de bord", () => {
    const kpis = dashboardKpis({
      chantiers: seed.chantiers,
      tasks: seed.tasks,
      entries: seed.entries,
      today: DEMO_TODAY,
    });
    expect(kpis).toEqual({
      activeChantiers: 12,
      startingThisMonth: 3,
      openTasks: 148,
      lateTasks: 5,
      hoursThisWeek: 312,
      workersThisWeek: 14,
      openSnags: 9,
      receptions: 2,
    });
  });

  it("calcule l'avancement des trois chantiers affichés", () => {
    const ratios: Record<string, number> = {
      "Résidence Les Tilleuls": 68,
      "Maison Perret": 44,
      "École de Seynod": 12,
    };
    for (const [name, percent] of Object.entries(ratios)) {
      const chantier = seed.chantiers.find((item) => item.name === name)!;
      const tasks = seed.tasks.filter((task) => task.chantierId === chantier.id);
      expect(progressPercent(tasks)).toBe(percent);
    }
  });

  it("garde le lot gros œuvre des Tilleuls à 6 tâches faites sur 9", () => {
    const tasks = seed.tasks.filter((task) => task.chantierId === siteId("tilleuls") && task.lot === "Gros œuvre");
    const [group] = groupTasksByLot(tasks);
    expect(group?.tasks).toHaveLength(9);
    expect(group?.done).toBe(6);
    expect(group?.tasks.slice(0, 5).map((task) => task.title)).toEqual([
      "Ferraillage dalle R+1",
      "Réservations gaines techniques",
      "Coulage dalle R+1",
      "Contrôle bureau de contrôle",
      "Lever réserve : joint de dilatation",
    ]);
  });

  it("prépare les quatre tâches du jour et 48 photos aux Tilleuls", () => {
    expect(seed.tasks.filter((task) => task.showOnToday)).toHaveLength(4);
    expect(seed.photos.filter((photo) => photo.chantierId === siteId("tilleuls"))).toHaveLength(48);
    expect(seed.documents.filter((document) => document.chantierId === siteId("tilleuls"))).toHaveLength(17);
    expect(seed.profiles.filter((profile) => profile.role !== "client")).toHaveLength(14);
  });
});

describe("règles métier", () => {
  it("refuse un second pointage d'arrivée et calcule les heures", () => {
    const entry = planClockIn([], {
      id: "f3000000-0000-4000-8000-000000000001",
      companyId: seed.company.id,
      profileId: personId("yanis"),
      chantierId: siteId("perret"),
      at: "2025-11-21T06:30:00.000Z",
    });
    expect(() =>
      planClockIn([entry], {
        id: "f3000000-0000-4000-8000-000000000002",
        companyId: seed.company.id,
        profileId: personId("yanis"),
        chantierId: siteId("perret"),
        at: "2025-11-21T07:00:00.000Z",
      }),
    ).toThrow(DomainError);
    const closed = planClockOut([entry], personId("yanis"), "2025-11-21T14:00:00.000Z");
    expect(closed.hours).toBe(7.5);
    expect(hoursBetween(entry.startedAt, closed.endedAt!)).toBe(7.5);
  });

  it("limite chaque rôle", () => {
    const camille = seed.profiles.find((profile) => profile.id === personId("camille"))!;
    const yanis = seed.profiles.find((profile) => profile.id === personId("yanis"))!;
    const claire = seed.profiles.find((profile) => profile.id === personId("claire"))!;
    const tilleuls = seed.chantiers.find((chantier) => chantier.id === siteId("tilleuls"))!;
    const perret = seed.chantiers.find((chantier) => chantier.id === siteId("perret"))!;

    expect(() => assertAllowed(camille, "chantier:create")).not.toThrow();
    expect(() => assertAllowed(yanis, "chantier:create")).toThrow(DomainError);
    expect(() => assertAllowed(claire, "export")).toThrow(DomainError);
    expect(() => assertAllowed(yanis, "time:write", { targetProfileId: personId("marc") })).toThrow(DomainError);
    expect(() =>
      assertAllowed(yanis, "task:write", { chantier: tilleuls, memberships: seed.memberships }),
    ).not.toThrow();
    expect(() =>
      assertAllowed(claire, "task:write", { chantier: tilleuls, memberships: seed.memberships }),
    ).toThrow(DomainError);

    expect(canViewChantier(claire, tilleuls, seed.memberships)).toBe(true);
    expect(canViewChantier(claire, perret, seed.memberships)).toBe(false);
    expect(canViewChantier(yanis, perret, seed.memberships)).toBe(true);
  });

  it("marque en retard uniquement les tâches ouvertes échues", () => {
    const late = seed.tasks.filter((task) => isTaskLate(task, DEMO_TODAY));
    expect(late).toHaveLength(5);
    expect(countOpenTasks(seed.tasks)).toBe(148);
    const plaquiste = seed.tasks.find((task) => task.title === "Relancer plaquiste")!;
    expect(taskStatusLabel(plaquiste, DEMO_TODAY)).toBe("Retard");
    expect(chantierStatusLabel("delayed", 4)).toBe("Retard 4 j");
  });

  it("exporte un CSV lisible par un tableur français", () => {
    const csv = chantiersToCsv([
      {
        name: "Résidence Les Tilleuls",
        clientName: "SCI Tilleuls",
        lead: "Camille Bernard",
        progress: 68,
        status: "Dans les temps",
        nextStep: "Dalle R+1",
      },
    ]);
    expect(csv.startsWith("\uFEFFChantier;Client;")).toBe(true);
    expect(csv).toContain("68 %");
    expect(formatHours(312)).toBe("312 h");
    expect(formatHours(7.5)).toBe("7,5 h");
  });
});
