import { describe, expect, it } from "vitest";
import { personId } from "../src/lib/data/catalog";
import { createChantierSchema, createTaskSchema, shareTokenSchema } from "../src/lib/validation/schemas";

describe("validation", () => {
  it("refuse un chantier sans nom et une date inversée", () => {
    const missing = createChantierSchema.safeParse({
      name: "  ",
      clientName: "SCI",
      address: "12 rue des Tilleuls",
      lots: "Gros œuvre",
      projectStart: "2025-11-21",
      projectEnd: "2026-06-30",
      phaseLabel: "Gros œuvre",
      phaseStart: "2025-11-21",
      phaseEnd: "2026-01-15",
      leadId: personId("camille"),
    });
    expect(missing.success).toBe(false);

    const reversed = createChantierSchema.safeParse({
      name: "Villa du recruteur",
      clientName: "Particulier",
      address: "1 rue Neuve, Annecy",
      lots: "Gros œuvre",
      projectStart: "2026-06-30",
      projectEnd: "2025-11-21",
      phaseLabel: "Gros œuvre",
      phaseStart: "2025-11-21",
      phaseEnd: "2026-01-15",
      leadId: personId("camille"),
    });
    expect(reversed.success).toBe(false);
  });

  it("accepte une tâche et un jeton de suivi", () => {
    const task = createTaskSchema.safeParse({
      chantierId: "b1000000-0000-4000-8000-000000000001",
      lot: "Gros œuvre",
      title: "Pose de l'échafaudage",
      detail: "",
      dueOn: "2025-11-28",
      kind: "task",
    });
    expect(task.success).toBe(true);
    expect(shareTokenSchema.safeParse("suivi-tilleuls-demo").success).toBe(true);
    expect(shareTokenSchema.safeParse("public").success).toBe(false);
  });
});
