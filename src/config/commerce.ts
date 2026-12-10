/**
 * ─────────────────────────────────────────────────────────────
 *  PROCESSUS COMMERCIAL
 *  Ces textes décrivent la façon dont vous traitez réellement
 *  les commandes. Ils sont repris dans la FAQ, les fiches produits
 *  et les CGV : gardez-les fidèles à votre fonctionnement.
 * ─────────────────────────────────────────────────────────────
 */

export const commerce = {
  /**
   * Moyens de paiement acceptés pour les prestations personnalisées.
   * Laisser vide tant que rien n'est configuré : le site affichera
   * « précisés dans votre devis ».
   * Exemples : ["Virement bancaire", "Lien de paiement par carte (Stripe, SumUp…)"]
   * À COMPLÉTER
   */
  paymentMethods: [] as string[],

  /** Moment du paiement pour les prestations personnalisées. À CONFIRMER. */
  paymentTiming:
    "Le paiement intervient après acceptation du devis et avant le démarrage de la création.",

  /** Mode de livraison des prestations personnalisées. */
  serviceDelivery: "Les fichiers finaux sont envoyés par e-mail ou via un lien de téléchargement sécurisé.",

  /** Point de départ des délais. */
  leadTimeStart:
    "Les délais indiqués sont donnés à titre indicatif et courent à compter de la réception du paiement et de l'ensemble des informations nécessaires.",

  /** Durée de validité d'un devis (jours). À CONFIRMER. */
  quoteValidityDays: 30,
} as const;
