import { timingSafeEqual } from "node:crypto";
import { PEOPLE, personId, type PersonKey } from "../data/catalog";

export const DEMO_PASSWORD = "chantier-demo";

export const DEMO_SHORTCUTS: { key: PersonKey; blurb: string }[] = [
  { key: "camille", blurb: "Conductrice · voit toute l'entreprise" },
  { key: "yanis", blurb: "Compagnon · pointe et ajoute des réserves" },
  { key: "claire", blurb: "Cliente · lecture seule sur Les Tilleuls" },
];

export function verifyDemoLogin(email: string, password: string): string | null {
  const person = PEOPLE.find((item) => item.email === email.trim().toLowerCase());
  if (!person) return null;
  const given = Buffer.from(password);
  const expected = Buffer.from(DEMO_PASSWORD);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  return personId(person.key);
}
