/**
 * ─────────────────────────────────────────────────────────────
 *  MESURE D'AUDIENCE (désactivée par défaut)
 *  Aucun outil de suivi n'est chargé tant que :
 *   1. NEXT_PUBLIC_ANALYTICS_PROVIDER n'est pas défini, ET
 *   2. le visiteur n'a pas donné son accord via le bandeau.
 *
 *  Fournisseur pris en charge : "plausible" (sans cookie, hébergé dans l'UE).
 *  Voir README → « Mesure d'audience » pour l'activation.
 * ─────────────────────────────────────────────────────────────
 */

export type AnalyticsProvider = "plausible";

const provider = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER;

export const analyticsConfig = {
  provider: provider === "plausible" ? ("plausible" as AnalyticsProvider) : null,
  /** Domaine déclaré dans Plausible (ex. votre-domaine.fr). */
  plausibleDomain: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ?? "",
  /** Script Plausible (modifiable si vous utilisez une instance auto-hébergée). */
  plausibleScriptUrl: process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL ?? "https://plausible.io/js/script.js",
};

export const analyticsEnabled = Boolean(analyticsConfig.provider && analyticsConfig.plausibleDomain);

/**
 * Événements commerciaux suivis. Aucune donnée personnelle n'est transmise :
 * uniquement le nom du produit, la catégorie ou la plateforme.
 */
export type AnalyticsEvent =
  | { name: "product_view"; props: { product: string } }
  | { name: "order_click"; props: { product: string } }
  | { name: "marketplace_click"; props: { product: string; platform: string } }
  | { name: "form_submit"; props: { request_type: string } }
  | { name: "notify_click"; props: { product: string } };
