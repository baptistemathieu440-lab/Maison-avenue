/**
 * Règles de validation du formulaire de contact, partagées entre
 * le navigateur (retour immédiat) et le serveur (contrôle qui fait foi).
 */
import { z } from "zod";

export const requestTypes = [
  { value: "commande", label: "Commander une prestation" },
  { value: "devis", label: "Demander un devis" },
  { value: "information", label: "Être informé d'un produit numérique" },
  { value: "question", label: "Poser une question" },
  { value: "rgpd", label: "Exercer mes droits sur mes données (RGPD)" },
  { value: "autre", label: "Autre demande" },
] as const;

export type RequestType = (typeof requestTypes)[number]["value"];

export const budgetRanges = [
  { value: "", label: "Je ne sais pas encore" },
  { value: "<50", label: "Moins de 50 €" },
  { value: "50-100", label: "50 à 100 €" },
  { value: "100-200", label: "100 à 200 €" },
  { value: "200-500", label: "200 à 500 €" },
  { value: ">500", label: "Plus de 500 €" },
] as const;

/** Pièce jointe : 1 fichier, 4 Mo maximum (limite compatible avec Vercel). */
export const ATTACHMENT_MAX_BYTES = 4 * 1024 * 1024;
export const ATTACHMENT_EXTENSIONS = ["pdf", "jpg", "jpeg", "png", "webp", "docx"] as const;
export const ATTACHMENT_ACCEPT = ".pdf,.jpg,.jpeg,.png,.webp,.docx";

const trimmed = (min: number, max: number, label: string) =>
  z
    .string()
    .trim()
    .min(min, min <= 1 ? `${label} : champ obligatoire.` : `${label} : ${min} caractères minimum.`)
    .max(max, `${label} : ${max} caractères maximum.`);

export const contactSchema = z.object({
  lastName: trimmed(1, 80, "Nom"),
  firstName: trimmed(1, 80, "Prénom"),
  email: z.string().trim().max(160).email("Adresse e-mail invalide."),
  requestType: z.enum(requestTypes.map((r) => r.value) as [RequestType, ...RequestType[]], {
    message: "Choisissez un type de demande.",
  }),
  product: z.string().trim().max(80).optional().default(""),
  subject: z.string().trim().max(80).optional().default(""),
  budget: z.enum(budgetRanges.map((b) => b.value) as [string, ...string[]]).optional().default(""),
  message: trimmed(20, 5000, "Description du besoin"),
  consent: z.literal("on", { message: "Votre accord est nécessaire pour traiter la demande." }),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type FieldErrors = Partial<Record<keyof ContactInput | "attachment" | "form", string>>;

export function flattenErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof FieldErrors | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

export function extensionOf(name: string): string {
  const i = name.lastIndexOf(".");
  return i === -1 ? "" : name.slice(i + 1).toLowerCase();
}
