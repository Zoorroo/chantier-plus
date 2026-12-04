import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { createSeed } from "../src/lib/data/seed";
import { renderSeedSql } from "../src/lib/data/seed-sql";
import { readSession, signSession } from "../src/lib/auth/session";

const migration = readFileSync("supabase/migrations/20261204101843_init_schema.sql", "utf8");

const tables = [
  "companies",
  "profiles",
  "chantiers",
  "memberships",
  "tasks",
  "photos",
  "documents",
  "time_entries",
  "activities",
];

describe("row level security", () => {
  it("active RLS forcée sur chaque table métier", () => {
    for (const table of tables) {
      expect(migration).toContain(`alter table public.${table} enable row level security`);
      expect(migration).toContain(`alter table public.${table} force row level security`);
    }
  });

  it("n'utilise pas les métadonnées éditables par l'utilisateur pour décider", () => {
    expect(migration).not.toContain("raw_user_meta_data");
    expect(migration).not.toContain("auth.jwt() -> 'user_metadata'");
    expect(migration).not.toContain("auth.role()");
    expect(migration).toContain("raw_app_meta_data");
    expect(migration).toContain("(select auth.uid())");
  });

  it("retire l'accès anon et exige with check sur les mises à jour", () => {
    expect(migration).toContain("from public, anon");
    expect(migration).toContain("create policy chantiers_update");
    expect(migration).toContain("create policy tasks_update");
    expect(migration).toContain("create policy time_entries_update");
    expect(migration).toContain("with check");
    expect(migration).toContain("chantier-photos");
  });
});

describe("seed SQL", () => {
  it("reproduit le jeu TypeScript, y compris les comptes de démo", () => {
    const sql = renderSeedSql(createSeed());
    expect(sql).toContain("Bâti Alpes");
    expect(sql).toContain("Résidence Les Tilleuls");
    expect(sql).toContain("camille.bernard@chantierplus.demo");
    expect(sql).toContain("claire.tilleul@chantierplus.demo");
    expect(sql.match(/insert into public\.chantiers/g)).toHaveLength(1);
    expect(sql.split("suivi-").length - 1).toBeGreaterThanOrEqual(12);
  });
});

describe("session de démo", () => {
  it("signe et vérifie un cookie, et rejette une signature altérée", () => {
    const token = signSession("a1000000-0000-4000-8000-000000000001", 1_700_000_000_000);
    expect(readSession(token, 1_700_000_000_000)).toBe("a1000000-0000-4000-8000-000000000001");
    expect(readSession(`${token}x`, 1_700_000_000_000)).toBeNull();
    expect(readSession(token, 1_700_000_000_000 + 1000 * 60 * 60 * 24 * 30)).toBeNull();
  });
});
