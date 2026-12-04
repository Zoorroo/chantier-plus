import { expect, test, type Page } from "@playwright/test";

const password = "chantier-demo";

async function login(page: Page, email: string) {
  await page.goto("/login");
  await page.getByLabel("Adresse e-mail").fill(email);
  await page.getByLabel("Mot de passe").fill(password);
  await page.getByRole("button", { name: "Se connecter" }).click();
  await expect(page).toHaveURL("/");
}

test.beforeEach(async ({ page }) => {
  await page.context().clearCookies();
  await login(page, "camille.bernard@chantierplus.demo");
  await page.goto("/reglages");
  await page.getByRole("button", { name: "Réinitialiser les données" }).click();
  await expect(page.getByText("Les données de démonstration ont été rechargées.")).toBeVisible();
});

test("le tableau de bord reprend les indicateurs de la maquette", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Bonjour Camille" })).toBeVisible();
  await expect(page.getByText("Semaine 47")).toBeVisible();
  await expect(page.getByText("312 h")).toBeVisible();
  await expect(page.getByRole("link", { name: "Résidence Les Tilleuls" }).first()).toBeVisible();
  await expect(page.getByText("Dans les temps").first()).toBeVisible();
  await expect(page.getByText("Retard 4 j")).toBeVisible();
});

test("un conducteur crée un chantier, une tâche et une réserve avec photo", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "+ Nouveau chantier" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Nom").fill("Villa du recruteur");
  await dialog.getByLabel("Client").fill("Particulier");
  await dialog.getByLabel("Adresse").fill("1 rue Neuve, Annecy");
  await dialog.getByLabel("Lots").fill("Gros œuvre");
  await dialog.getByRole("button", { name: "Enregistrer le chantier" }).click();
  await expect(page.getByRole("heading", { name: /Villa du recruteur/ })).toBeVisible();

  await page.getByRole("button", { name: "+ Tâche" }).click();
  const taskDialog = page.getByRole("dialog");
  await taskDialog.getByLabel("Titre").fill("Pose de l'échafaudage");
  await taskDialog.getByLabel("Lot").fill("Échafaudage");
  await taskDialog.getByRole("button", { name: "Ajouter la tâche" }).click();
  await expect(page.getByText("Pose de l'échafaudage")).toBeVisible();

  await page.getByRole("button", { name: "Réserve" }).click();
  const snagDialog = page.getByRole("dialog");
  await snagDialog.getByLabel("Titre").fill("Éclat sur nez de marche");
  await snagDialog.getByLabel("Photo").setInputFiles("e2e/fixtures/pixel.png");
  await snagDialog.getByRole("button", { name: "Ajouter la réserve" }).click();
  await expect(page.getByText("Éclat sur nez de marche")).toBeVisible();
  await expect(page.getByRole("img", { name: "Éclat sur nez de marche" })).toBeVisible();
});

test("un compagnon pointe son arrivée sur mobile", async ({ page }) => {
  await page.getByRole("button", { name: "Se déconnecter" }).click();
  await page.setViewportSize({ width: 390, height: 844 });
  await login(page, "yanis.khelifi@chantierplus.demo");
  await expect(page.getByRole("heading", { name: "Bonjour Yanis" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Aujourd’hui" })).toBeVisible();
  await page.getByRole("button", { name: "Pointer mon arrivée" }).click();
  await expect(page.getByRole("button", { name: "Pointer mon départ" })).toBeVisible();
  await page.goto("/pointage");
  await expect(page.getByText("En cours").first()).toBeVisible();
});

test("la cliente et le lien public sont en lecture seule", async ({ page }) => {
  await page.context().clearCookies();
  await page.goto("/suivi/suivi-tilleuls-demo");
  await expect(page.getByRole("heading", { name: /Résidence Les Tilleuls/ })).toBeVisible();
  await expect(page.getByText("lecture seule")).toBeVisible();
  await expect(page.getByRole("button", { name: "+ Tâche" })).toHaveCount(0);
  await expect(page.getByText("Ferraillage dalle R+1")).toBeVisible();

  await login(page, "claire.tilleul@chantierplus.demo");
  await expect(page.getByRole("link", { name: "Résidence Les Tilleuls" }).first()).toBeVisible();
  await expect(page.getByText("Maison Perret")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "+ Nouveau chantier" })).toHaveCount(0);
  await page.goto("/chantiers/b1000000-0000-4000-8000-000000000001");
  await expect(page.getByRole("button", { name: "+ Tâche" })).toHaveCount(0);
});

test("captures pour le README", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Bonjour Camille" })).toBeVisible();
  await page.screenshot({ path: "docs/screenshots/dashboard.png" });
  await page.goto("/chantiers/b1000000-0000-4000-8000-000000000001");
  await expect(page.getByText("Ferraillage dalle R+1")).toBeVisible();
  await page.screenshot({ path: "docs/screenshots/chantier.png" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Pointer mon arrivée" })).toBeVisible();
  await page.screenshot({ path: "docs/screenshots/mobile.png" });
});
