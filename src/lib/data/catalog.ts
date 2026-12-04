import type { ChantierStatus, Role, TaskKind, TaskStatus, Tone } from "../domain/types";

export const COMPANY_ID = "a0000000-0000-4000-8000-000000000001";

export const PERSON_KEYS = [
  "camille",
  "ines",
  "yanis",
  "marc",
  "lea",
  "hugo",
  "chloe",
  "adam",
  "sarah",
  "julien",
  "manon",
  "karim",
  "emilie",
  "thomas",
  "claire",
] as const;

export type PersonKey = (typeof PERSON_KEYS)[number];

export const SITE_KEYS = [
  "tilleuls",
  "perret",
  "seynod",
  "arve",
  "bouvier",
  "fontaine",
  "prebilly",
  "villa",
  "gymnase",
  "mairie",
  "semnoz",
  "hangar",
] as const;

export type SiteKey = (typeof SITE_KEYS)[number];

export function personId(key: PersonKey): string {
  const index = PERSON_KEYS.indexOf(key) + 1;
  return `a1000000-0000-4000-8000-${index.toString(16).padStart(12, "0")}`;
}

export function siteId(key: SiteKey): string {
  const index = SITE_KEYS.indexOf(key) + 1;
  return `b1000000-0000-4000-8000-${index.toString(16).padStart(12, "0")}`;
}

export type PersonSpec = {
  key: PersonKey;
  firstName: string;
  fullName: string;
  initials: string;
  role: Role;
  avatarColor: string;
  email: string;
  hours: number;
  homeSite: SiteKey;
  extraHours?: { hours: number; site: SiteKey };
};

export const PEOPLE: PersonSpec[] = [
  { key: "camille", firstName: "Camille", fullName: "Camille Bernard", initials: "CB", role: "conducteur", avatarColor: "#FEC84B", email: "camille.bernard@chantierplus.demo", hours: 24, homeSite: "tilleuls" },
  { key: "ines", firstName: "Inès", fullName: "Inès Robert", initials: "IR", role: "conducteur", avatarColor: "#2F5BEA", email: "ines.robert@chantierplus.demo", hours: 23, homeSite: "seynod" },
  { key: "yanis", firstName: "Yanis", fullName: "Yanis Khelifi", initials: "YK", role: "compagnon", avatarColor: "#12B76A", email: "yanis.khelifi@chantierplus.demo", hours: 22, homeSite: "perret" },
  { key: "marc", firstName: "Marc", fullName: "Marc Duval", initials: "MD", role: "compagnon", avatarColor: "#7A5AF8", email: "marc.duval@chantierplus.demo", hours: 7.5, homeSite: "seynod", extraHours: { hours: 15.5, site: "bouvier" } },
  { key: "lea", firstName: "Léa", fullName: "Léa Morel", initials: "LM", role: "compagnon", avatarColor: "#0BA5EC", email: "lea.morel@chantierplus.demo", hours: 22, homeSite: "prebilly" },
  { key: "hugo", firstName: "Hugo", fullName: "Hugo Perrin", initials: "HP", role: "compagnon", avatarColor: "#F79009", email: "hugo.perrin@chantierplus.demo", hours: 22, homeSite: "fontaine" },
  { key: "chloe", firstName: "Chloé", fullName: "Chloé Fabre", initials: "CF", role: "compagnon", avatarColor: "#667085", email: "chloe.fabre@chantierplus.demo", hours: 22, homeSite: "arve" },
  { key: "adam", firstName: "Adam", fullName: "Adam Benali", initials: "AB", role: "compagnon", avatarColor: "#2F5BEA", email: "adam.benali@chantierplus.demo", hours: 22, homeSite: "semnoz" },
  { key: "sarah", firstName: "Sarah", fullName: "Sarah Nguyen", initials: "SN", role: "compagnon", avatarColor: "#12B76A", email: "sarah.nguyen@chantierplus.demo", hours: 22, homeSite: "villa" },
  { key: "julien", firstName: "Julien", fullName: "Julien Costa", initials: "JC", role: "compagnon", avatarColor: "#7A5AF8", email: "julien.costa@chantierplus.demo", hours: 22, homeSite: "gymnase" },
  { key: "manon", firstName: "Manon", fullName: "Manon Leroy", initials: "ML", role: "compagnon", avatarColor: "#0BA5EC", email: "manon.leroy@chantierplus.demo", hours: 22, homeSite: "mairie" },
  { key: "karim", firstName: "Karim", fullName: "Karim Haddad", initials: "KH", role: "compagnon", avatarColor: "#F04438", email: "karim.haddad@chantierplus.demo", hours: 22, homeSite: "hangar" },
  { key: "emilie", firstName: "Émilie", fullName: "Émilie Rousseau", initials: "ER", role: "compagnon", avatarColor: "#F79009", email: "emilie.rousseau@chantierplus.demo", hours: 22, homeSite: "bouvier" },
  { key: "thomas", firstName: "Thomas", fullName: "Thomas Girard", initials: "TG", role: "compagnon", avatarColor: "#667085", email: "thomas.girard@chantierplus.demo", hours: 22, homeSite: "fontaine" },
  { key: "claire", firstName: "Claire", fullName: "Claire Tilleul", initials: "CT", role: "client", avatarColor: "#FEC84B", email: "claire.tilleul@chantierplus.demo", hours: 0, homeSite: "tilleuls" },
];

export type SiteSpec = {
  key: SiteKey;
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
  lead: PersonKey;
  shareToken: string;
  boardGantt: boolean;
  listRank: number;
  done: number;
  open: number;
  snags: number;
  late: number;
};

export const SITES: SiteSpec[] = [
  {
    key: "tilleuls",
    name: "Résidence Les Tilleuls",
    clientName: "SCI Tilleuls",
    address: "12 rue des Tilleuls, Annecy",
    lots: "Gros œuvre, charpente, couverture",
    projectStart: "2025-09-02",
    projectEnd: "2026-03-31",
    phaseLabel: "Gros œuvre",
    phaseStart: "2025-11-03",
    phaseEnd: "2025-12-21",
    phaseColor: "#2F5BEA",
    showProgressOnBar: true,
    status: "on_track",
    delayDays: 0,
    nextStep: "Dalle R+1",
    nextStepOn: "2025-11-21",
    lead: "camille",
    shareToken: "suivi-tilleuls-demo",
    boardGantt: true,
    listRank: 1,
    done: 17,
    open: 8,
    snags: 1,
    late: 0,
  },
  {
    key: "perret",
    name: "Maison Perret",
    clientName: "Particulier",
    address: "8 chemin des Écureuils, Annecy",
    lots: "Second œuvre, menuiseries",
    projectStart: "2025-08-18",
    projectEnd: "2026-02-27",
    phaseLabel: "Second œuvre",
    phaseStart: "2025-11-10",
    phaseEnd: "2025-12-07",
    phaseColor: "#7A5AF8",
    showProgressOnBar: false,
    status: "watch",
    delayDays: 0,
    nextStep: "Menuiseries",
    nextStepOn: "2025-11-22",
    lead: "yanis",
    shareToken: "suivi-perret-demo",
    boardGantt: true,
    listRank: 2,
    done: 11,
    open: 14,
    snags: 2,
    late: 1,
  },
  {
    key: "seynod",
    name: "École de Seynod",
    clientName: "Commune",
    address: "4 avenue de la Mairie, Seynod",
    lots: "Désamiantage, démolition",
    projectStart: "2025-10-06",
    projectEnd: "2026-06-30",
    phaseLabel: "Désamiantage puis démolition",
    phaseStart: "2025-11-24",
    phaseEnd: "2026-01-11",
    phaseColor: "#F79009",
    showProgressOnBar: false,
    status: "delayed",
    delayDays: 4,
    nextStep: "Désamiantage",
    nextStepOn: "2025-11-25",
    lead: "ines",
    shareToken: "suivi-seynod-demo",
    boardGantt: true,
    listRank: 3,
    done: 3,
    open: 22,
    snags: 1,
    late: 1,
  },
  {
    key: "arve",
    name: "Bureaux Arve",
    clientName: "SCI Arve",
    address: "22 quai de la Tournette, Annecy",
    lots: "Réception, levée de réserves",
    projectStart: "2025-06-02",
    projectEnd: "2025-11-28",
    phaseLabel: "Réception",
    phaseStart: "2025-11-03",
    phaseEnd: "2025-11-23",
    phaseColor: "#12B76A",
    showProgressOnBar: false,
    status: "reception",
    delayDays: 0,
    nextStep: "PV de réception",
    nextStepOn: "2025-11-21",
    lead: "camille",
    shareToken: "suivi-arve-demo",
    boardGantt: true,
    listRank: 4,
    done: 18,
    open: 4,
    snags: 1,
    late: 0,
  },
  {
    key: "bouvier",
    name: "Chalet Bouvier",
    clientName: "Famille Bouvier",
    address: "Chemin du Col, Le Semnoz",
    lots: "Charpente, couverture",
    projectStart: "2025-09-15",
    projectEnd: "2026-04-30",
    phaseLabel: "Charpente",
    phaseStart: "2025-12-01",
    phaseEnd: "2026-01-04",
    phaseColor: "#0BA5EC",
    showProgressOnBar: false,
    status: "on_track",
    delayDays: 0,
    nextStep: "Livraison fermettes",
    nextStepOn: "2025-11-26",
    lead: "marc",
    shareToken: "suivi-bouvier-demo",
    boardGantt: true,
    listRank: 5,
    done: 8,
    open: 12,
    snags: 1,
    late: 1,
  },
  {
    key: "fontaine",
    name: "Atelier Fontaine",
    clientName: "Fontaine Métal",
    address: "Zone des Îles, Annecy",
    lots: "Gros œuvre",
    projectStart: "2025-10-20",
    projectEnd: "2026-08-31",
    phaseLabel: "En attente permis",
    phaseStart: "2025-12-15",
    phaseEnd: "2026-01-11",
    phaseColor: "#98A2B3",
    showProgressOnBar: false,
    status: "permit",
    delayDays: 0,
    nextStep: "Instruction du permis",
    nextStepOn: "2025-12-15",
    lead: "thomas",
    shareToken: "suivi-fontaine-demo",
    boardGantt: true,
    listRank: 6,
    done: 2,
    open: 10,
    snags: 0,
    late: 0,
  },
  {
    key: "prebilly",
    name: "Immeuble Pré Billy",
    clientName: "SCCV Pré Billy",
    address: "Pré Billy, Pringy",
    lots: "Gros œuvre, second œuvre",
    projectStart: "2025-07-07",
    projectEnd: "2026-05-29",
    phaseLabel: "Second œuvre",
    phaseStart: "2025-11-17",
    phaseEnd: "2025-12-28",
    phaseColor: "#7A5AF8",
    showProgressOnBar: false,
    status: "on_track",
    delayDays: 0,
    nextStep: "Cloisons R+2",
    nextStepOn: "2025-11-27",
    lead: "lea",
    shareToken: "suivi-prebilly-demo",
    boardGantt: false,
    listRank: 7,
    done: 6,
    open: 14,
    snags: 1,
    late: 1,
  },
  {
    key: "villa",
    name: "Villa Duingt",
    clientName: "Particulier",
    address: "3 route du Lac, Duingt",
    lots: "Réception",
    projectStart: "2025-05-12",
    projectEnd: "2025-11-30",
    phaseLabel: "Réception",
    phaseStart: "2025-11-03",
    phaseEnd: "2025-11-23",
    phaseColor: "#12B76A",
    showProgressOnBar: false,
    status: "reception",
    delayDays: 0,
    nextStep: "Levée des réserves",
    nextStepOn: "2025-11-28",
    lead: "ines",
    shareToken: "suivi-villa-demo",
    boardGantt: false,
    listRank: 8,
    done: 14,
    open: 5,
    snags: 1,
    late: 0,
  },
  {
    key: "gymnase",
    name: "Gymnase Poisy",
    clientName: "Commune de Poisy",
    address: "Rue des Sports, Poisy",
    lots: "Gros œuvre",
    projectStart: "2025-11-03",
    projectEnd: "2026-09-30",
    phaseLabel: "Installation",
    phaseStart: "2025-11-24",
    phaseEnd: "2026-01-11",
    phaseColor: "#2F5BEA",
    showProgressOnBar: false,
    status: "on_track",
    delayDays: 0,
    nextStep: "Installation de chantier",
    nextStepOn: "2025-11-24",
    lead: "yanis",
    shareToken: "suivi-gymnase-demo",
    boardGantt: false,
    listRank: 9,
    done: 0,
    open: 16,
    snags: 0,
    late: 0,
  },
  {
    key: "mairie",
    name: "Mairie de Sillingy",
    clientName: "Commune de Sillingy",
    address: "Place de la Mairie, Sillingy",
    lots: "Toiture, façades",
    projectStart: "2025-11-10",
    projectEnd: "2026-04-15",
    phaseLabel: "Échafaudage",
    phaseStart: "2025-11-17",
    phaseEnd: "2026-01-04",
    phaseColor: "#0BA5EC",
    showProgressOnBar: false,
    status: "on_track",
    delayDays: 0,
    nextStep: "Montage échafaudage",
    nextStepOn: "2025-11-26",
    lead: "camille",
    shareToken: "suivi-mairie-demo",
    boardGantt: false,
    listRank: 10,
    done: 1,
    open: 15,
    snags: 1,
    late: 0,
  },
  {
    key: "semnoz",
    name: "Résidence Semnoz",
    clientName: "SCI Semnoz",
    address: "Avenue du Rhône, Annecy",
    lots: "Gros œuvre, charpente",
    projectStart: "2025-09-29",
    projectEnd: "2026-07-31",
    phaseLabel: "Élévation",
    phaseStart: "2025-11-10",
    phaseEnd: "2025-12-21",
    phaseColor: "#F79009",
    showProgressOnBar: false,
    status: "on_track",
    delayDays: 0,
    nextStep: "Voiles R+3",
    nextStepOn: "2025-11-28",
    lead: "ines",
    shareToken: "suivi-semnoz-demo",
    boardGantt: false,
    listRank: 11,
    done: 9,
    open: 12,
    snags: 0,
    late: 0,
  },
  {
    key: "hangar",
    name: "Hangar Vovray",
    clientName: "Transports Vovray",
    address: "ZI de Vovray, Annecy",
    lots: "Dallage, structure métallique",
    projectStart: "2025-11-17",
    projectEnd: "2026-03-31",
    phaseLabel: "Préparation",
    phaseStart: "2025-12-01",
    phaseEnd: "2026-01-11",
    phaseColor: "#98A2B3",
    showProgressOnBar: false,
    status: "on_track",
    delayDays: 0,
    nextStep: "Terrassement",
    nextStepOn: "2025-11-27",
    lead: "marc",
    shareToken: "suivi-hangar-demo",
    boardGantt: false,
    listRank: 12,
    done: 4,
    open: 16,
    snags: 0,
    late: 1,
  },
];

export type HeroTask = {
  site: SiteKey;
  lot: string;
  title: string;
  detail: string;
  status: TaskStatus;
  kind: TaskKind;
  dueOn: string | null;
  assignee: PersonKey | null;
  createdBy: PersonKey;
  sortOrder: number;
  showOnToday: boolean;
  todayColor: Tone | null;
};

export const HERO_TASKS: HeroTask[] = [
  { site: "tilleuls", lot: "Gros œuvre", title: "Ferraillage dalle R+1", detail: "Équipe Marc · terminé lun.", status: "done", kind: "task", dueOn: "2025-11-17", assignee: "marc", createdBy: "camille", sortOrder: 1, showOnToday: false, todayColor: null },
  { site: "tilleuls", lot: "Gros œuvre", title: "Réservations gaines techniques", detail: "Plombier · terminé mar.", status: "done", kind: "task", dueOn: "2025-11-18", assignee: null, createdBy: "camille", sortOrder: 2, showOnToday: false, todayColor: null },
  { site: "tilleuls", lot: "Gros œuvre", title: "Coulage dalle R+1", detail: "Ven. 21/11 · toupie réservée 7 h", status: "planned", kind: "task", dueOn: "2025-11-21", assignee: "marc", createdBy: "camille", sortOrder: 3, showOnToday: true, todayColor: "blue" },
  { site: "tilleuls", lot: "Gros œuvre", title: "Contrôle bureau de contrôle", detail: "Avant coulage · à confirmer", status: "to_confirm", kind: "task", dueOn: "2025-11-21", assignee: "ines", createdBy: "camille", sortOrder: 4, showOnToday: false, todayColor: null },
  { site: "tilleuls", lot: "Gros œuvre", title: "Lever réserve : joint de dilatation", detail: "Ajoutée par Inès · photo jointe", status: "snag", kind: "snag", dueOn: null, assignee: "ines", createdBy: "ines", sortOrder: 5, showOnToday: false, todayColor: null },
  { site: "tilleuls", lot: "Gros œuvre", title: "Coulage des semelles", detail: "Équipe Marc · terminé le 3/11", status: "done", kind: "task", dueOn: "2025-11-03", assignee: "marc", createdBy: "camille", sortOrder: 6, showOnToday: false, todayColor: null },
  { site: "tilleuls", lot: "Gros œuvre", title: "Élévation murs RDC", detail: "Équipe Marc · terminé le 7/11", status: "done", kind: "task", dueOn: "2025-11-07", assignee: "marc", createdBy: "camille", sortOrder: 7, showOnToday: false, todayColor: null },
  { site: "tilleuls", lot: "Gros œuvre", title: "Plancher haut RDC", detail: "Terminé le 12/11", status: "done", kind: "task", dueOn: "2025-11-12", assignee: "marc", createdBy: "camille", sortOrder: 8, showOnToday: false, todayColor: null },
  { site: "tilleuls", lot: "Gros œuvre", title: "Voiles cage d'escalier", detail: "Terminé le 14/11", status: "done", kind: "task", dueOn: "2025-11-14", assignee: "hugo", createdBy: "camille", sortOrder: 9, showOnToday: false, todayColor: null },
  { site: "perret", lot: "Second œuvre", title: "Livraison menuiseries 10 h", detail: "Quincaillerie confirmée", status: "planned", kind: "task", dueOn: "2025-11-21", assignee: "yanis", createdBy: "yanis", sortOrder: 1, showOnToday: true, todayColor: "amber" },
  { site: "perret", lot: "Second œuvre", title: "Relancer plaquiste", detail: "Relance envoyée mercredi", status: "planned", kind: "task", dueOn: "2025-11-19", assignee: "yanis", createdBy: "camille", sortOrder: 2, showOnToday: true, todayColor: "red" },
  { site: "seynod", lot: "Désamiantage", title: "Désamiantage zone A", detail: "Entreprise spécialisée · zone confinée", status: "planned", kind: "task", dueOn: "2025-11-17", assignee: "ines", createdBy: "ines", sortOrder: 1, showOnToday: false, todayColor: null },
  { site: "arve", lot: "Réception", title: "Réception électricité", detail: "Consuel obtenu", status: "planned", kind: "task", dueOn: "2025-11-21", assignee: "chloe", createdBy: "camille", sortOrder: 1, showOnToday: true, todayColor: "green" },
];

export const TILLEULS_DOCUMENTS = [
  ["Plan RDC architecte", "Plan"],
  ["Plan R+1", "Plan"],
  ["CCTP gros œuvre", "Administratif"],
  ["CCAP", "Administratif"],
  ["Planning contractuel", "Administratif"],
  ["PV de réunion S45", "PV"],
  ["PV de réunion S46", "PV"],
  ["PV de réception partielle", "PV"],
  ["DOE charpente (brouillon)", "Administratif"],
  ["Attestation décennale", "Administratif"],
  ["DIC", "Sécurité"],
  ["PPSPS", "Sécurité"],
  ["Rapport bureau de contrôle", "Contrôle"],
  ["Bon de commande toupie", "Administratif"],
  ["Fiche technique du joint", "Contrôle"],
  ["Avis technique façade", "Contrôle"],
  ["Plan de géomètre", "Plan"],
] as const;

export const PHOTO_CAPTIONS = [
  "Ferraillage",
  "Réservations",
  "Façade nord",
  "Escalier",
  "Livraison",
] as const;

export const TASK_TITLES = [
  "Coffrage des voiles",
  "Décoffrage des poteaux",
  "Pose des armatures",
  "Reprise d'enduit",
  "Étanchéité des relevés",
  "Pose des bastaings",
  "Traitement de charpente",
  "Liteaunage",
  "Pose des tuiles",
  "Scellement des garde-corps",
  "Trémie d'escalier",
  "Réservation plomberie",
  "Gainage électrique",
  "Test d'étanchéité",
  "Nettoyage de fin de poste",
  "Implantation géomètre",
  "Contrôle altimétrique",
  "Livraison d'agglos",
  "Pose des linteaux",
  "Coulage de longrine",
  "Ferraillage des semelles",
  "Pose de l'échafaudage",
  "Bâchage de la façade",
  "Réglage des huisseries",
  "Contrôle des aplombs",
] as const;

export const SNAG_TITLES = [
  "Fissure d'angle au RDC",
  "Enduit cloqué en façade",
  "Menuiserie qui frotte",
  "Garde-corps mal scellé",
  "Infiltration en toiture",
  "Carrelage sonnant",
  "Seuil non conforme",
  "Trappe non affleurante",
] as const;

export const LATE_TITLES = [
  "Livraison d'agglos en retard",
  "Validation du bureau de contrôle",
  "Reprise des fondations",
] as const;

export const ACTIVITIES: {
  site: SiteKey;
  actor: PersonKey | null;
  body: string;
  tone: Tone;
  at: string;
}[] = [
  { site: "perret", actor: "yanis", body: "a ajouté 6 photos · Maison Perret", tone: "green", at: "2025-11-21T09:40:00.000Z" },
  { site: "arve", actor: "ines", body: "a validé le PV de réception · Bureaux Arve", tone: "blue", at: "2025-11-21T09:05:00.000Z" },
  { site: "bouvier", actor: null, body: "Livraison décalée au 26/11 · Chalet Bouvier", tone: "amber", at: "2025-11-21T08:20:00.000Z" },
  { site: "tilleuls", actor: null, body: "Réserve ajoutée : joint de dilatation · Tilleuls", tone: "red", at: "2025-11-20T16:10:00.000Z" },
  { site: "seynod", actor: "marc", body: "a pointé 7,5 h · École de Seynod", tone: "blue", at: "2025-11-20T15:45:00.000Z" },
];
