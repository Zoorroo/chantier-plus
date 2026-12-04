import { z } from "zod";

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Indiquez une date valide.");

export const loginSchema = z.object({
  email: z.email("Indiquez une adresse e-mail valide."),
  password: z.string().min(1, "Indiquez le mot de passe."),
});

export const createChantierSchema = z
  .object({
    name: z.string().trim().min(3, "Indiquez le nom du chantier.").max(120),
    clientName: z.string().trim().min(2, "Indiquez le client.").max(120),
    address: z.string().trim().min(5, "Indiquez l'adresse.").max(200),
    lots: z.string().trim().min(2, "Indiquez les lots.").max(200),
    projectStart: day,
    projectEnd: day,
    phaseLabel: z.string().trim().min(2, "Indiquez la phase en cours.").max(80),
    phaseStart: day,
    phaseEnd: day,
    leadId: z.uuid("Choisissez un conducteur."),
  })
  .refine((value) => value.projectEnd >= value.projectStart, {
    message: "La livraison est antérieure au démarrage.",
    path: ["projectEnd"],
  })
  .refine((value) => value.phaseEnd >= value.phaseStart, {
    message: "La fin de phase est antérieure au début.",
    path: ["phaseEnd"],
  });

export const createTaskSchema = z.object({
  chantierId: z.uuid(),
  lot: z.string().trim().min(2, "Indiquez le lot.").max(80),
  title: z.string().trim().min(3, "Indiquez le titre.").max(140),
  detail: z.string().trim().max(240).optional(),
  dueOn: z.union([day, z.literal("")]).optional(),
  kind: z.enum(["task", "snag"]),
});

export const taskStatusSchema = z.object({
  taskId: z.uuid(),
});

export const clockSchema = z.object({
  chantierId: z.uuid(),
});

export const shareTokenSchema = z
  .string()
  .regex(/^suivi-[A-Za-z0-9_-]{8,80}$/, "Lien de suivi invalide.");

export type CreateChantierInput = z.infer<typeof createChantierSchema>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;

export function firstIssue(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Le formulaire est incomplet.";
}
