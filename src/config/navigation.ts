/** Navigation principale et liens de pied de page. */

export const mainNav = [
  { label: "Boutique", href: "/boutique" },
  { label: "Business", href: "/business" },
  { label: "Personal", href: "/personal" },
  { label: "Produits numériques", href: "/produits-numeriques" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "À propos", href: "/a-propos" },
] as const;

export const footerNav = {
  studio: [
    { label: "À propos", href: "/a-propos" },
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
