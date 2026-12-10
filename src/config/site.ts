/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURATION CENTRALE DE LA MARQUE
 *  Nom, signature, coordonnées publiques, réseaux sociaux.
 *  Tout ce qui est `null` ou vide est automatiquement masqué
 *  sur le site : rien n'est affiché tant que ce n'est pas réel.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "MAISON AVENUE",
  /** Nom écrit en casse normale, utilisé dans les phrases. */
  displayName: "Maison Avenue",
  tagline: "Make every detail matter.",
  positioning: "Design · Documents · Produits numériques",
  description:
    "Studio créatif : documents professionnels, supports de communication et produits numériques. CV, identités visuelles, menus, publications et modèles, pensés avec soin.",
  locale: "fr_FR",
  language: "fr",

  /**
   * URL publique du site. Définie par la variable d'environnement
   * NEXT_PUBLIC_SITE_URL (ex. https://www.votre-domaine.fr).
   * Sur Vercel, l'URL de production est utilisée par défaut.
   */
  url: resolveSiteUrl(),

  /**
   * Adresse e-mail affichée publiquement (footer, page contact).
   * Laisser `null` pour ne rien afficher : le formulaire reste le canal principal.
   * À COMPLÉTER — voir LAUNCH_CHECKLIST.md
   */
  publicEmail: null as string | null,

  /**
   * Réseaux sociaux. N'ajoutez que des comptes existants.
   * Exemple : { label: "Instagram", href: "https://www.instagram.com/votrecompte" }
   */
  socials: [] as { label: string; href: string }[],

  /** Délai de réponse annoncé aux demandes de contact (jours ouvrés). */
  responseTimeBusinessDays: 2,
} as const;

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export function absoluteUrl(path = "/"): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
