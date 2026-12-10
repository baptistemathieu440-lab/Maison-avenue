/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO
 *  Les projets ci-dessous sont des CONCEPTS DE DÉMONSTRATION :
 *  aucune marque, aucun client et aucun résultat n'est réel.
 *
 *  Pour ajouter un vrai projet :
 *   1. Déposez vos images dans /public/images/portfolio/
 *   2. Ajoutez un bloc avec `demo: false`, `image: "/images/portfolio/xxx.webp"`
 *   3. N'indiquez un nom de client qu'avec son accord écrit.
 * ─────────────────────────────────────────────────────────────
 */
import type { MockupKind } from "@/components/mockups/types";

export type PortfolioCategory =
  | "Plaquettes"
  | "Identités"
  | "CV"
  | "Menus"
  | "Réseaux sociaux"
  | "Présentations";

export type PortfolioItem = {
  slug: string;
  title: string;
  category: PortfolioCategory;
  summary: string;
  /** Prestation correspondante (lien vers la fiche). */
  relatedProduct?: string;
  /** true = concept de démonstration (mention affichée automatiquement). */
  demo: boolean;
  /** Nom du client, uniquement pour un projet réel et avec son accord. */
  client?: string;
  mockup: MockupKind;
  image?: string;
  alt: string;
};

export const portfolioCategories: PortfolioCategory[] = [
  "Plaquettes",
  "Identités",
  "CV",
  "Menus",
  "Réseaux sociaux",
  "Présentations",
];

export const portfolio: PortfolioItem[] = [
  {
    slug: "atelier-lune-identite",
    title: "Atelier Lune",
    category: "Identités",
    summary:
      "Identité d'un atelier de céramique imaginaire : palette minérale, typographie fine, plaquette et grille tarifaire assorties.",
    relatedProduct: "business-identity-pack",
    demo: true,
    mockup: "identity",
    alt: "Concept d'identité visuelle pour un atelier de céramique fictif",
  },
  {
    slug: "maison-olive-menu",
    title: "Maison Olive",
    category: "Menus",
    summary:
      "Carte d'un bistrot méditerranéen fictif : deux colonnes, prix alignés, allergènes discrets et version smartphone.",
    relatedProduct: "restaurant-menu-pack",
    demo: true,
    mockup: "menu",
    alt: "Concept de menu pour un bistrot fictif",
  },
  {
    slug: "cv-direction-projet",
    title: "CV · Cheffe de projet",
    category: "CV",
    summary:
      "CV en deux colonnes pour un profil de gestion de projet : compétences hiérarchisées et chiffres clés mis en avant.",
    relatedProduct: "cv-signature",
    demo: true,
    mockup: "cv",
    alt: "Concept de CV en deux colonnes pour un profil fictif",
  },
  {
    slug: "studio-pilates-social",
    title: "Studio Équilibre",
    category: "Réseaux sociaux",
    summary:
      "Série de publications pour un studio de pilates imaginaire : conseils, planning et annonces dans une même grille.",
    relatedProduct: "social-media-pack",
    demo: true,
    mockup: "social",
    alt: "Concept de grille Instagram pour un studio de pilates fictif",
  },
  {
    slug: "cabinet-conseil-plaquette",
    title: "Cabinet Ardoise",
    category: "Plaquettes",
    summary:
      "Plaquette commerciale recto-verso pour un cabinet de conseil fictif : offre, méthode et contact sur deux pages.",
    relatedProduct: "business-identity-pack",
    demo: true,
    mockup: "brochure",
    alt: "Concept de plaquette commerciale pour un cabinet fictif",
  },
  {
    slug: "presentation-lancement",
    title: "Présentation de lancement",
    category: "Présentations",
    summary:
      "Présentation 16:9 pour le lancement d'une offre imaginaire : sommaire, chiffres clés et calendrier.",
    relatedProduct: "business-identity-pack",
    demo: true,
    mockup: "presentation",
    alt: "Concept de présentation professionnelle au format 16:9",
  },
];
