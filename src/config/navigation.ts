/**
 * Navigation du site, regroupée par catégories.
 * Le menu (ordinateur et mobile) et le pied de page sont générés à partir d'ici.
 */

export type NavLink = { label: string; href: string; description?: string };
export type NavGroup = { label: string; links: NavLink[] };

export const navGroups: NavGroup[] = [
  {
    label: "Offres",
    links: [
      { label: "Boutique", href: "/boutique", description: "Toutes les offres, avec leurs prix" },
      { label: "Business", href: "/business", description: "Supports pour entreprises et commerces" },
      { label: "Personal", href: "/personal", description: "CV, candidatures, organisation" },
      { label: "Produits numériques", href: "/produits-numeriques", description: "Planners et templates à télécharger" },
    ],
  },
  {
    label: "Le studio",
    links: [
      { label: "Portfolio", href: "/portfolio", description: "Exemples de réalisations" },
      { label: "Comment ça marche", href: "/comment-ca-marche", description: "La méthode et nos engagements" },
      { label: "À propos", href: "/a-propos", description: "La philosophie du studio" },
    ],
  },
  {
    label: "Aide",
    links: [
      { label: "FAQ", href: "/faq", description: "Délais, formats, paiement, remboursement" },
      { label: "Contact", href: "/contact", description: "Commande, devis ou question" },
    ],
  },
];

export const footerNav = {
  studio: [
    { label: "À propos", href: "/a-propos" },
    { label: "Comment ça marche", href: "/comment-ca-marche" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
  offres: [
    { label: "Boutique", href: "/boutique" },
    { label: "Maison Avenue Business", href: "/business" },
    { label: "Maison Avenue Personal", href: "/personal" },
    { label: "Produits numériques", href: "/produits-numeriques" },
  ],
  legal: [
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "Conditions générales de vente", href: "/cgv" },
    { label: "Licences d'utilisation", href: "/licences" },
    { label: "Politique de confidentialité", href: "/confidentialite" },
    { label: "Cookies", href: "/cookies" },
  ],
} as const;
