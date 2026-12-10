/**
 * ─────────────────────────────────────────────────────────────
 *  INFORMATIONS LÉGALES
 *  Aucune de ces informations n'a été inventée. Chaque valeur `null`
 *  s'affiche sur le site sous la forme d'un champ jaune
 *  « À compléter », pour qu'aucun oubli ne passe inaperçu.
 *
 *  Liste complète et explications : LEGAL_CHECKLIST.md
 * ─────────────────────────────────────────────────────────────
 */

export const legal = {
  /** Nom ou dénomination sociale (ex. nom et prénom pour un entrepreneur individuel). */
  legalName: null as string | null,
  /** Forme juridique (ex. Entrepreneur individuel (micro-entreprise), SASU, EURL…). */
  legalForm: null as string | null,
  /** Capital social (sociétés uniquement). Laisser null pour un entrepreneur individuel. */
  shareCapital: null as string | null,
  /** Numéro SIREN / SIRET. */
  siret: null as string | null,
  /** Immatriculation RCS / RNE (ville et numéro) si applicable. */
  registration: null as string | null,
  /** Adresse du siège ou de domiciliation. */
  address: null as string | null,
  /** E-mail de contact légal. */
  email: null as string | null,
  /** Téléphone (facultatif selon votre situation, à vérifier). */
  phone: null as string | null,
  /** Numéro de TVA intracommunautaire, si vous y êtes assujetti. */
  vatNumber: null as string | null,
  /**
   * Mention TVA affichée près des prix. Exemples :
   *  - "TVA non applicable, art. 293 B du CGI" (franchise en base)
   *  - "Prix TTC"
   */
  vatMention: null as string | null,
  /** Directeur ou directrice de la publication (personne physique). */
  publicationDirector: null as string | null,
  /** Responsable du traitement des données personnelles. */
  dataController: null as string | null,
  /** E-mail dédié aux demandes RGPD (peut être identique à l'e-mail de contact). */
  privacyEmail: null as string | null,
  /** Médiateur de la consommation : nom, site web, adresse. Obligatoire pour la vente aux consommateurs. */
  mediator: null as { name: string; website: string; address: string } | null,
  /** Assurance professionnelle, si vous en avez une (facultatif selon l'activité). */
  insurance: null as string | null,

  /** Hébergeur : Vercel par défaut. À vérifier sur https://vercel.com/legal si l'information change. */
  host: {
    name: "Vercel Inc.",
    address: "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
    website: "https://vercel.com",
  },

  /** Date de dernière mise à jour des documents légaux (texte libre). */
  lastUpdated: null as string | null,
} as const;

/** Prestataires techniques qui traitent des données (sous-traitants RGPD). */
export const processors = [
  {
    name: "Vercel Inc.",
    purpose: "Hébergement du site et journaux techniques",
    location: "États-Unis (transferts encadrés : à vérifier dans le DPA de Vercel)",
  },
  {
    name: "Resend",
    purpose: "Acheminement des e-mails du formulaire de contact",
    location: "États-Unis (transferts encadrés : à vérifier dans le DPA de Resend)",
  },
] as const;
