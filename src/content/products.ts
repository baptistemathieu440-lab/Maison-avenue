/**
 * ─────────────────────────────────────────────────────────────
 *  CATALOGUE MAISON AVENUE
 *  Toutes les offres du site sont définies ici : prix, contenus,
 *  délais, formats, liens d'achat. Les pages se mettent à jour
 *  automatiquement.
 *
 *  ▸ Modifier un prix : changez `price` (en euros TTC ou HT selon
 *    votre régime de TVA, voir src/content/legal.ts → vatMention).
 *  ▸ Ajouter un produit : copiez un bloc existant, changez le `slug`
 *    (unique, en minuscules avec tirets : il devient l'URL).
 *  ▸ Activer la vente d'un produit numérique : voir le README,
 *    section « Configurer les liens de paiement ».
 * ─────────────────────────────────────────────────────────────
 */

import type { MockupKind } from "@/components/mockups/types";

export type Category = "pro" | "particuliers" | "numeriques" | "packs";
export type Platform = "etsy" | "payhip" | "gumroad";

export const categoryLabels: Record<Category, string> = {
  pro: "Professionnels",
  particuliers: "Particuliers",
  numeriques: "Produits numériques",
  packs: "Packs",
};

export const platformLabels: Record<Platform, string> = {
  etsy: "Etsy",
  payhip: "Payhip",
  gumroad: "Gumroad",
};

type BaseProduct = {
  /** Identifiant unique, utilisé dans l'URL : /boutique/<slug> */
  slug: string;
  name: string;
  /** Prix de lancement en euros. */
  price: number;
  categories: Category[];
  /** Accroche courte (cartes produits). */
  tagline: string;
  /** Présentation (fiche produit). */
  description: string;
  /** Objectif : ce que le produit apporte concrètement. */
  purpose: string;
  /** Contenu inclus : liste exacte. */
  includes: string[];
  /** Formats de livraison. */
  formats: string[];
  /** Conditions de personnalisation. */
  customization: string;
  visual: {
    /** Aperçu généré par le site (maquette originale). */
    mockup: MockupKind;
    /**
     * Facultatif : chemin d'une image réelle dans /public (ex. "/images/produits/cv-signature.webp").
     * Si renseigné, l'image remplace la maquette générée.
     */
    image?: string;
    alt: string;
  };
  seo: { title: string; description: string };
  /** À qui s'adresse l'offre (affiché « Idéal pour »). */
  idealFor: string[];
  /** Questions fréquentes propres à l'offre. */
  faq: { question: string; answer: string }[];
};

export type ServiceProduct = BaseProduct & {
  kind: "service";
  /** Délai indicatif, à compter de la réception de toutes les informations nécessaires. */
  leadTime: string;
  /** Nombre de séries de corrections incluses. */
  revisions: number;
  /** Ce que le client doit fournir. */
  requirements: string[];
  /** Ce qui n'est pas compris (pour éviter toute ambiguïté). */
  notIncluded: string[];
  /** Suppléments possibles (sur devis tant qu'aucun tarif n'est fixé). */
  extras: string[];
  /** Déroulé de la prestation, étape par étape. */
  steps: { title: string; text: string }[];
};

export type DigitalProduct = BaseProduct & {
  kind: "digital";
  /** Logiciels / supports compatibles. */
  compatibility: string;
  /** Résumé des droits d'utilisation (détail : page /licences). */
  license: string;
  /**
   * `true` uniquement lorsque les fichiers finaux existent ET ont été vérifiés.
   * Tant que `false`, le produit est présenté « En préparation », sans bouton d'achat.
   */
  ready: boolean;
  /**
   * Lien de vente réel (Etsy, Payhip ou Gumroad). Laisser `null` tant qu'il n'existe pas.
   * Le bouton « Acheter » n'apparaît que si `ready` est `true` ET qu'un lien valide est renseigné.
   * Exemple : { platform: "payhip", url: "https://payhip.com/b/XXXX" }
   */
  purchase: { platform: Platform; url: string } | null;
  /** Pour un bundle : slugs des produits inclus (affiche l'économie réelle). */
  bundleOf?: string[];
};

export type Product = ServiceProduct | DigitalProduct;

/** Règle par défaut : une série de corrections pour les prestations personnalisées. */
const DEFAULT_REVISIONS = 1;

export const products: Product[] = [
  // ───────────────────────── MAISON AVENUE PRO ─────────────────────────
  {
    kind: "service",
    slug: "pack-identite-pro",
    name: "Pack Identité Pro",
    price: 119,
    categories: ["pro"],
    tagline: "Une image professionnelle cohérente, sur tous vos supports essentiels.",
    description:
      "Le Pack Identité Pro réunit les documents dont une jeune entreprise ou un indépendant a besoin pour se présenter avec assurance : une présentation, une plaquette, une grille tarifaire et une signature e-mail, tous dessinés dans le même langage graphique.",
    purpose:
      "Donner à votre activité une présence soignée et homogène, pour rassurer vos prospects dès le premier contact et présenter vos offres sans improviser.",
    includes: [
      "Présentation professionnelle : jusqu'à 10 pages (format écran 16:9)",
      "Plaquette de présentation : 2 pages, format A4 (recto-verso)",
      "Grille tarifaire : 1 page, format A4",
      "Signature e-mail : 1 modèle avec vos coordonnées",
      "Harmonisation graphique : palette, typographies et règles d'usage réunies sur une fiche récapitulative",
    ],
    formats: [
      "PDF haute définition pour l'écran",
      "PDF prêt pour l'impression",
      "PNG pour la signature e-mail",
    ],
    customization:
      "Chaque document est créé à partir de vos textes, de votre logo et de vos informations. Les couleurs et typographies sont choisies avec vous ou reprises de votre identité existante.",
    leadTime: "10 jours ouvrés",
    revisions: DEFAULT_REVISIONS,
    requirements: [
      "Votre logo en bonne définition (si vous en avez un)",
      "Les textes de présentation et la liste de vos offres et tarifs",
      "Vos coordonnées professionnelles",
      "Vos préférences visuelles ou des exemples qui vous plaisent",
    ],
    notIncluded: [
      "Création de logo",
      "Rédaction complète des textes (une relecture de mise en forme est incluse)",
      "Impression",
      "Fichiers sources modifiables",
    ],
    extras: [
      "Série de corrections supplémentaire",
      "Pages ou documents supplémentaires",
      "Fichiers sources modifiables",
      "Livraison express",
    ],
    idealFor: ["Indépendants et freelances qui lancent leur activité", "Petites entreprises dont les documents manquent d'unité", "Commerçants qui veulent présenter leurs tarifs clairement"],
    steps: [{"title": "Votre demande", "text": "Vous choisissez la prestation et décrivez votre besoin via le formulaire. Réponse sous 2 jours ouvrés."}, {"title": "Confirmation et paiement", "text": "Le studio vous confirme le contenu, le prix et le délai. La création démarre après votre accord et le paiement."}, {"title": "Première version", "text": "Vous recevez une première version environ 6 jours ouvrés après le démarrage."}, {"title": "Vos retours", "text": "Vous regroupez vos demandes de modification en un seul retour (une série de corrections incluse)."}, {"title": "Livraison", "text": "Les fichiers finaux vous sont envoyés 2 à 3 jours ouvrés après vos retours, aux formats annoncés. Délai total indicatif : 10 jours ouvrés."}],
    faq: [{"question": "Je n'ai pas de logo, est-ce un problème ?", "answer": "Non. La création de logo n'est pas incluse, mais les documents peuvent être construits autour d'une mise en forme typographique de votre nom. Une création de logo peut être proposée sur devis."}, {"question": "Puis-je modifier les documents moi-même ensuite ?", "answer": "Les fichiers livrés sont des PDF et PNG prêts à l'emploi. Les fichiers sources modifiables sont disponibles en supplément si vous souhaitez les faire évoluer vous-même."}, {"question": "Pouvez-vous rédiger mes textes ?", "answer": "Le pack comprend la mise en forme et une relecture de vos textes. Une rédaction complète peut être proposée sur devis."}],
    visual: {
      mockup: "identity",
      alt: "Aperçu d'une identité professionnelle : plaquette, grille tarifaire et carte, sur fond beige",
    },
    seo: {
      title: "Pack Identité Pro : supports professionnels cohérents",
      description:
        "Présentation, plaquette, grille tarifaire et signature e-mail harmonisées pour indépendants et petites entreprises. Prix de lancement 119 €.",
    },
  },
  {
    kind: "service",
    slug: "pack-reseaux-sociaux",
    name: "Pack Réseaux sociaux",
    price: 89,
    categories: ["pro"],
    tagline: "Dix visuels prêts à publier, avec leurs légendes.",
    description:
      "Une série de dix publications conçues comme un ensemble : même grille, mêmes couleurs, même ton. Chaque visuel est livré avec une proposition de légende pour vous faire gagner du temps.",
    purpose:
      "Installer une présence régulière et reconnaissable sur vos réseaux, sans repartir de zéro à chaque publication.",
    includes: [
      "10 visuels pour les réseaux sociaux",
      "1 proposition de légende par visuel, rédigée à partir de vos informations",
      "Une ligne graphique commune à l'ensemble des visuels",
      "Formats adaptés à la plateforme : carré 1:1, portrait 4:5 ou story 9:16 (un format par visuel)",
    ],
    formats: ["PNG ou JPG haute définition", "Légendes dans un document texte"],
    customization:
      "Les visuels reprennent vos couleurs, votre logo et vos messages. Vous indiquez les sujets à traiter (offres, conseils, annonces, coulisses…).",
    leadTime: "7 jours ouvrés",
    revisions: DEFAULT_REVISIONS,
    requirements: [
      "Les sujets ou messages des 10 publications",
      "Votre logo et vos couleurs",
      "Vos photos, si vous souhaitez les intégrer",
      "La ou les plateformes visées",
    ],
    notIncluded: [
      "Publication et programmation des posts",
      "Gestion de communauté",
      "Achat de photos ou d'illustrations sous licence",
    ],
    extras: [
      "Déclinaison d'un visuel dans un format supplémentaire",
      "Visuels supplémentaires",
      "Série de corrections supplémentaire",
    ],
    idealFor: ["Commerces et indépendants présents sur Instagram, Facebook ou LinkedIn", "Personnes qui manquent de temps pour créer leurs visuels", "Lancement d'une offre ou d'une nouvelle saison"],
    steps: [{"title": "Votre demande", "text": "Vous choisissez la prestation et décrivez votre besoin via le formulaire. Réponse sous 2 jours ouvrés."}, {"title": "Confirmation et paiement", "text": "Le studio vous confirme le contenu, le prix et le délai. La création démarre après votre accord et le paiement."}, {"title": "Première version", "text": "Vous recevez une première version environ 4 jours ouvrés après le démarrage."}, {"title": "Vos retours", "text": "Vous regroupez vos demandes de modification en un seul retour (une série de corrections incluse)."}, {"title": "Livraison", "text": "Les fichiers finaux vous sont envoyés 1 à 2 jours ouvrés après vos retours, aux formats annoncés. Délai total indicatif : 7 jours ouvrés."}],
    faq: [{"question": "Publiez-vous les visuels pour moi ?", "answer": "Non. Vous recevez les visuels et les légendes, prêts à publier. La publication et la gestion du compte restent de votre côté."}, {"question": "Puis-je avoir un même visuel en carré et en story ?", "answer": "Chaque visuel est livré dans un format. Une déclinaison dans un autre format est possible en supplément."}, {"question": "Puis-je réutiliser la grille plus tard ?", "answer": "Oui, la ligne graphique est pensée pour être reconnaissable. Une nouvelle série peut être commandée en gardant le même style."}],
    visual: {
      mockup: "social",
      alt: "Aperçu d'une grille de neuf publications aux tons ivoire et bleu nuit",
    },
    seo: {
      title: "Pack Réseaux sociaux : 10 visuels et légendes pour vos réseaux",
      description:
        "Dix publications cohérentes, au format de votre plateforme, avec leurs légendes. Prix de lancement 89 €.",
    },
  },
  {
    kind: "service",
    slug: "pack-menu-restaurant",
    name: "Pack Menu Restaurant",
    price: 79,
    categories: ["pro"],
    tagline: "Un menu clair, élégant et facile à lire.",
    description:
      "Création ou refonte de votre carte : hiérarchie des plats, prix lisibles, mise en page soignée. Vous recevez une version pour l'impression et une version numérique optimisée pour le téléphone.",
    purpose:
      "Aider vos clients à choisir plus facilement et donner à votre établissement une image à la hauteur de votre cuisine.",
    includes: [
      "Création ou refonte d'un menu : jusqu'à 2 pages, format A4 ou A5",
      "Mise en page professionnelle à votre image",
      "Hiérarchisation des informations : catégories, plats, prix, allergènes",
      "Version numérique optimisée pour la lecture sur smartphone",
    ],
    formats: ["PDF prêt pour l'impression", "PDF numérique léger pour le partage en ligne"],
    customization:
      "Le menu est construit à partir de votre carte actuelle (photo, document ou liste). Couleurs, ambiance et typographies sont adaptées à votre établissement.",
    leadTime: "5 jours ouvrés",
    revisions: DEFAULT_REVISIONS,
    requirements: [
      "La liste complète de vos plats, descriptions et prix",
      "Les informations sur les allergènes à faire figurer",
      "Votre logo et, si possible, des photos de votre établissement",
    ],
    notIncluded: ["Impression", "Photographie culinaire", "Traduction"],
    extras: [
      "Pages supplémentaires",
      "Version traduite (à partir de votre traduction)",
      "Mise à jour ultérieure des prix",
      "Série de corrections supplémentaire",
    ],
    idealFor: ["Restaurants, cafés, bars et traiteurs", "Établissements qui changent de carte", "Carte papier difficile à lire ou à mettre à jour"],
    steps: [{"title": "Votre demande", "text": "Vous choisissez la prestation et décrivez votre besoin via le formulaire. Réponse sous 2 jours ouvrés."}, {"title": "Confirmation et paiement", "text": "Le studio vous confirme le contenu, le prix et le délai. La création démarre après votre accord et le paiement."}, {"title": "Première version", "text": "Vous recevez une première version environ 3 jours ouvrés après le démarrage."}, {"title": "Vos retours", "text": "Vous regroupez vos demandes de modification en un seul retour (une série de corrections incluse)."}, {"title": "Livraison", "text": "Les fichiers finaux vous sont envoyés 1 à 2 jours ouvrés après vos retours, aux formats annoncés. Délai total indicatif : 5 jours ouvrés."}],
    faq: [{"question": "L'impression est-elle comprise ?", "answer": "Non. Vous recevez un PDF prêt pour l'impression, à transmettre à l'imprimeur de votre choix."}, {"question": "Et si mes prix changent ?", "answer": "Une mise à jour ultérieure des prix peut être réalisée sur devis, sans refaire toute la mise en page."}, {"question": "Comment mes clients consultent-ils la version numérique ?", "answer": "Vous recevez un PDF léger, optimisé pour le téléphone, à mettre en ligne sur votre site, vos réseaux ou derrière un QR code."}],
    visual: {
      mockup: "menu",
      alt: "Aperçu d'un menu de restaurant en deux colonnes sur papier ivoire",
    },
    seo: {
      title: "Pack Menu Restaurant : création de menu de restaurant",
      description:
        "Création ou refonte de menu, versions impression et smartphone. Pour restaurants, cafés et traiteurs. Prix de lancement 79 €.",
    },
  },

  // ───────────────────────── MAISON AVENUE PARTICULIERS ─────────────────────────
  {
    kind: "service",
    slug: "cv-signature",
    name: "CV Signature",
    price: 39,
    categories: ["particuliers"],
    tagline: "Un CV moderne qui met votre parcours en valeur.",
    description:
      "Nous reprenons votre CV actuel pour le restructurer et le mettre en page : informations hiérarchisées, compétences mises en avant, lecture rapide pour un recruteur.",
    purpose:
      "Présenter votre parcours de façon claire et professionnelle, pour que l'essentiel se voie en quelques secondes.",
    includes: [
      "CV moderne et structuré : 1 page (2 pages si votre parcours le justifie)",
      "Mise en valeur des compétences et des réalisations",
      "Hiérarchisation des informations et reformulations de forme",
      "Mise en page lisible à l'écran comme à l'impression",
    ],
    formats: ["PDF"],
    customization:
      "Mise en page adaptée à votre secteur (plus sobre ou plus créative) et à votre parcours. Photo facultative.",
    leadTime: "3 jours ouvrés",
    revisions: DEFAULT_REVISIONS,
    requirements: [
      "Votre CV actuel ou la liste de vos expériences, formations et compétences",
      "Le type de poste visé",
      "Une photo, si vous souhaitez en intégrer une",
    ],
    notIncluded: [
      "Rédaction du contenu à partir de zéro",
      "Traduction",
      "Lettre de motivation (voir Pack Carrière)",
      "Fichier modifiable",
    ],
    extras: ["Version dans une autre langue (à partir de votre traduction)", "Série de corrections supplémentaire"],
    idealFor: ["Étudiants et jeunes diplômés", "Personnes en recherche d'emploi ou en reconversion", "CV existant trop chargé ou peu lisible"],
    steps: [{"title": "Votre demande", "text": "Vous choisissez la prestation et décrivez votre besoin via le formulaire. Réponse sous 2 jours ouvrés."}, {"title": "Confirmation et paiement", "text": "Le studio vous confirme le contenu, le prix et le délai. La création démarre après votre accord et le paiement."}, {"title": "Première version", "text": "Vous recevez une première version environ 2 jours ouvrés après le démarrage."}, {"title": "Vos retours", "text": "Vous regroupez vos demandes de modification en un seul retour (une série de corrections incluse)."}, {"title": "Livraison", "text": "Les fichiers finaux vous sont envoyés 1 jour ouvré après vos retours, aux formats annoncés. Délai total indicatif : 3 jours ouvrés."}],
    faq: [{"question": "Dois-je fournir un CV déjà rédigé ?", "answer": "Oui, ou au minimum la liste de vos expériences, formations et compétences. Le studio restructure et reformule la forme, mais ne rédige pas votre parcours à partir de zéro."}, {"question": "Le CV passera-t-il les logiciels de recrutement ?", "answer": "La mise en page reste sobre et lisible, avec un vrai texte sélectionnable dans le PDF, ce qui facilite sa lecture par ces logiciels."}, {"question": "Puis-je le modifier moi-même plus tard ?", "answer": "Le CV est livré en PDF. Si vous souhaitez un fichier modifiable, le Pack Carrière inclut une lettre au format modifiable ; pour le CV, précisez-le dans votre demande."}],
    visual: {
      mockup: "cv",
      alt: "Aperçu d'un CV mis en page en deux colonnes sur fond neutre",
    },
    seo: {
      title: "CV Signature : création de CV professionnel",
      description:
        "Création de CV moderne et structuré, livré en PDF sous 3 jours ouvrés. Prix de lancement 39 €.",
    },
  },
  {
    kind: "service",
    slug: "pack-carriere",
    name: "Pack Carrière",
    price: 69,
    categories: ["particuliers", "packs"],
    tagline: "CV, lettre et suivi de candidatures, dans un ensemble cohérent.",
    description:
      "Tout le nécessaire pour une recherche d'emploi organisée : un CV mis en page, une lettre de motivation assortie que vous pourrez adapter à chaque offre, et un tableau pour suivre vos candidatures.",
    purpose:
      "Candidater avec des documents cohérents et garder le fil de vos démarches, sans perdre de temps sur la forme.",
    includes: [
      "CV professionnel (contenu identique au CV Signature)",
      "Lettre de motivation mise en page, assortie au CV, modifiable pour chaque candidature",
      "Modèle de suivi des candidatures (tableur)",
      "Une présentation graphique commune aux trois documents",
    ],
    formats: [
      "CV en PDF",
      "Lettre en PDF et en format modifiable (Word ou Google Docs)",
      "Suivi des candidatures pour Google Sheets ou Excel",
    ],
    customization:
      "La lettre est mise en forme à partir de votre texte et structurée pour être facilement adaptée à chaque offre.",
    leadTime: "5 jours ouvrés",
    revisions: DEFAULT_REVISIONS,
    requirements: [
      "Votre CV actuel ou vos informations de parcours",
      "Un premier jet de lettre ou les points clés à mettre en avant",
      "Le type de poste visé",
    ],
    notIncluded: ["Rédaction des lettres pour chaque offre", "Traduction", "Coaching ou accompagnement à l'entretien"],
    extras: ["Lettre supplémentaire mise en page", "Série de corrections supplémentaire"],
    idealFor: ["Recherche d'emploi active avec plusieurs candidatures", "Stage, alternance ou premier emploi", "Reconversion professionnelle"],
    steps: [{"title": "Votre demande", "text": "Vous choisissez la prestation et décrivez votre besoin via le formulaire. Réponse sous 2 jours ouvrés."}, {"title": "Confirmation et paiement", "text": "Le studio vous confirme le contenu, le prix et le délai. La création démarre après votre accord et le paiement."}, {"title": "Première version", "text": "Vous recevez une première version environ 3 jours ouvrés après le démarrage."}, {"title": "Vos retours", "text": "Vous regroupez vos demandes de modification en un seul retour (une série de corrections incluse)."}, {"title": "Livraison", "text": "Les fichiers finaux vous sont envoyés 1 à 2 jours ouvrés après vos retours, aux formats annoncés. Délai total indicatif : 5 jours ouvrés."}],
    faq: [{"question": "Rédigez-vous une lettre pour chaque offre ?", "answer": "Non. Vous recevez une lettre mise en page et structurée, au format modifiable, que vous adaptez vous-même à chaque offre."}, {"question": "Comment fonctionne le suivi des candidatures ?", "answer": "C'est un tableur simple (Google Sheets ou Excel) : entreprise, poste, date d'envoi, relance, réponse. Vous voyez où en est chaque candidature."}, {"question": "Quelle différence avec le CV Signature ?", "answer": "Le CV est le même. Le Pack Carrière ajoute la lettre assortie et le tableau de suivi, pour 30 € de plus."}],
    visual: {
      mockup: "career",
      alt: "Aperçu d'un CV, d'une lettre assortie et d'un tableau de suivi",
    },
    seo: {
      title: "Pack Carrière : CV, lettre de motivation et suivi de candidatures",
      description:
        "CV professionnel, lettre de motivation assortie et modèle de suivi des candidatures. Prix de lancement 69 €.",
    },
  },

  // ───────────────────────── DIGITAL PRODUCTS ─────────────────────────
  {
    kind: "digital",
    slug: "planificateur-budget",
    name: "Planificateur de budget",
    price: 12,
    categories: ["numeriques", "particuliers"],
    tagline: "Suivre ses dépenses et son épargne, mois après mois.",
    description:
      "Un planificateur budgétaire pensé pour être utilisé vraiment : budget mensuel, suivi des dépenses par catégorie, objectifs d'épargne et bilan de fin de mois.",
    purpose: "Visualiser où va votre argent et avancer sereinement vers vos objectifs.",
    includes: [
      "Budget mensuel prévisionnel",
      "Suivi des dépenses par catégorie",
      "Suivi de l'épargne et des objectifs",
      "Bilan mensuel et annuel",
    ],
    formats: ["PDF imprimable A4", "Version tableur (Google Sheets / Excel)"],
    compatibility: "Lecteur PDF, Google Sheets ou Microsoft Excel.",
    customization: "Modèle standard : catégories et montants modifiables dans la version tableur.",
    license: "Usage personnel. Revente et redistribution interdites.",
    ready: false,
    purchase: null,
    idealFor: ["Particuliers qui veulent reprendre la main sur leurs dépenses", "Étudiants et premiers budgets", "Projets d'épargne (voyage, achat, imprévus)"],
    faq: [{"question": "Faut-il savoir utiliser un tableur ?", "answer": "Non. Les calculs sont automatiques : vous saisissez vos montants, les totaux et graphiques se mettent à jour."}, {"question": "Puis-je l'imprimer ?", "answer": "Oui, une version PDF imprimable au format A4 est incluse en plus de la version tableur."}],
    visual: { mockup: "budget", alt: "Aperçu d'un tableau de budget mensuel avec graphiques sobres" },
    seo: {
      title: "Planificateur de budget : modèle de suivi de budget",
      description: "Planificateur budgétaire imprimable et tableur : dépenses, épargne, objectifs. 12 €.",
    },
  },
  {
    kind: "digital",
    slug: "modele-business-plan",
    name: "Modèle de business plan",
    price: 19,
    categories: ["numeriques", "pro"],
    tagline: "La structure d'un business plan clair, prête à compléter.",
    description:
      "Un modèle guidé qui vous accompagne section par section : présentation du projet, marché, offre, stratégie commerciale et prévisionnel financier.",
    purpose: "Structurer votre projet et présenter un document lisible à un partenaire, une banque ou un financeur.",
    includes: [
      "Modèle de business plan structuré, avec consignes par section",
      "Tableau prévisionnel simple (chiffre d'affaires, charges, résultat)",
      "Mise en page professionnelle prête à présenter",
    ],
    formats: ["Document modifiable (Word / Google Docs)", "Tableur prévisionnel (Google Sheets / Excel)"],
    compatibility: "Microsoft Word, Google Docs, Google Sheets ou Microsoft Excel.",
    customization: "Modèle standard entièrement modifiable.",
    license:
      "Usage dans le cadre de votre propre activité. Revente et redistribution du modèle interdites. Ce modèle ne constitue pas un conseil financier ou juridique.",
    ready: false,
    purchase: null,
    idealFor: ["Porteurs de projet et créateurs d'entreprise", "Demande de prêt ou de financement", "Indépendants qui veulent structurer leur activité"],
    faq: [{"question": "Le modèle remplace-t-il un expert-comptable ?", "answer": "Non. C'est un outil pour structurer et présenter votre projet. Pour les chiffres et le statut juridique, faites-vous accompagner par un professionnel."}, {"question": "Est-il adapté à mon secteur ?", "answer": "La structure est générale et convient à la plupart des activités. Chaque section comporte des consignes pour l'adapter à votre cas."}],
    visual: { mockup: "business-plan", alt: "Aperçu d'un modèle de business plan avec sommaire et tableau" },
    seo: {
      title: "Modèle de business plan : modèle de business plan",
      description: "Modèle de business plan guidé et tableur prévisionnel, modifiables. 19 €.",
    },
  },
  {
    kind: "digital",
    slug: "suivi-des-ventes",
    name: "Tableau de suivi des ventes",
    price: 15,
    categories: ["numeriques", "pro"],
    tagline: "Vos ventes, votre chiffre d'affaires et vos clients en un coup d'œil.",
    description:
      "Un tableur de suivi commercial avec saisie simple des ventes et tableau de bord automatique : chiffre d'affaires mensuel, produits les plus vendus, suivi des clients.",
    purpose: "Piloter votre activité avec des chiffres fiables plutôt qu'à l'intuition.",
    includes: [
      "Journal des ventes",
      "Tableau de bord mensuel et annuel",
      "Classement des produits ou prestations",
      "Suivi des clients",
    ],
    formats: ["Tableur Google Sheets / Excel"],
    compatibility: "Google Sheets ou Microsoft Excel.",
    customization: "Catégories, produits et objectifs modifiables.",
    license: "Usage dans le cadre de votre propre activité. Revente et redistribution interdites.",
    ready: false,
    purchase: null,
    idealFor: ["Indépendants et petites boutiques", "Vendeurs en ligne (Etsy, Vinted Pro, site e-commerce)", "Prestataires qui facturent à la mission"],
    faq: [{"question": "Remplace-t-il un logiciel de comptabilité ?", "answer": "Non. Il sert à suivre et visualiser vos ventes. Il ne produit ni factures ni déclarations."}, {"question": "Combien de ventes puis-je saisir ?", "answer": "Le tableur n'a pas de limite pratique pour une petite activité : une ligne par vente, sur toute l'année."}],
    visual: { mockup: "suivi-des-ventes", alt: "Aperçu d'un tableau de bord des ventes avec histogramme" },
    seo: {
      title: "Tableau de suivi des ventes : tableau de suivi des ventes",
      description: "Tableur de suivi des ventes avec tableau de bord automatique. 15 €.",
    },
  },
  {
    kind: "digital",
    slug: "agenda-personnel",
    name: "Agenda personnel",
    price: 9,
    categories: ["numeriques", "particuliers"],
    tagline: "Organiser ses semaines avec calme et clarté.",
    description:
      "Un agenda épuré pour planifier vos semaines et vos mois, suivre vos habitudes et garder vos objectifs en vue.",
    purpose: "Prendre l'habitude de planifier, sans surcharge visuelle.",
    includes: ["Pages hebdomadaires et mensuelles", "Suivi des habitudes", "Pages objectifs et notes"],
    formats: ["PDF imprimable A4", "PDF annotable sur tablette"],
    compatibility: "Lecteur PDF ou application d'annotation (GoodNotes, Notability, etc.).",
    customization: "Modèle standard non daté, utilisable à tout moment de l'année.",
    license: "Usage personnel. Revente et redistribution interdites.",
    ready: false,
    purchase: null,
    idealFor: ["Étudiants", "Personnes qui aiment planifier sur papier ou sur tablette", "Suivi d'habitudes et d'objectifs"],
    faq: [{"question": "Est-il daté ?", "answer": "Non, il est non daté : vous pouvez le commencer à n'importe quel moment de l'année."}, {"question": "Fonctionne-t-il sur iPad ?", "answer": "Oui, la version PDF annotable s'utilise avec des applications comme GoodNotes ou Notability."}],
    visual: { mockup: "planner", alt: "Aperçu d'un agenda hebdomadaire épuré" },
    seo: {
      title: "Agenda personnel : agenda hebdomadaire et mensuel",
      description: "Agenda imprimable et annotable : semaines, mois, habitudes, objectifs. 9 €.",
    },
  },
  {
    kind: "digital",
    slug: "pack-lancement-activite",
    name: "Pack Lancement d'activité",
    price: 29,
    categories: ["numeriques", "pro", "packs"],
    tagline: "Modèle de business plan et Tableau de suivi des ventes réunis.",
    description:
      "Les deux outils pour démarrer une activité sur de bonnes bases : structurer votre projet avec le Modèle de business plan, puis suivre vos ventes avec le Tableau de suivi des ventes.",
    purpose: "Passer du projet au pilotage avec deux outils cohérents.",
    includes: ["Modèle de business plan (document et tableur prévisionnel)", "Tableau de suivi des ventes (tableur)"],
    formats: ["Document modifiable (Word / Google Docs)", "Tableurs (Google Sheets / Excel)"],
    compatibility: "Microsoft Word, Google Docs, Google Sheets ou Microsoft Excel.",
    customization: "Modèles standards entièrement modifiables.",
    license: "Usage dans le cadre de votre propre activité. Revente et redistribution interdites.",
    ready: false,
    purchase: null,
    bundleOf: ["modele-business-plan", "suivi-des-ventes"],
    idealFor: ["Création ou reprise d'entreprise", "Indépendants qui démarrent", "Personnes qui veulent passer du projet au suivi de leurs ventes"],
    faq: [{"question": "Quelle économie par rapport à l'achat séparé ?", "answer": "Le pack coûte 29 € au lieu de 34 € si les deux modèles sont achetés séparément."}],
    visual: { mockup: "starter-bundle", alt: "Aperçu de deux documents professionnels superposés" },
    seo: {
      title: "Pack Lancement d'activité : business plan et suivi des ventes",
      description: "Modèle de business plan et Tableau de suivi des ventes réunis. 29 €.",
    },
  },
];

// ───────────────────────── Fonctions utilitaires ─────────────────────────

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function productsIn(category: Category): Product[] {
  return products.filter((p) => p.categories.includes(category));
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
}

/** Prix cumulé des produits d'un bundle (pour afficher une économie réelle, jamais inventée). */
export function bundleSeparatePrice(product: DigitalProduct): number | null {
  if (!product.bundleOf?.length) return null;
  const items = product.bundleOf.map(getProduct);
  if (items.some((i) => !i)) return null;
  return items.reduce((sum, i) => sum + (i?.price ?? 0), 0);
}

/** Domaines autorisés pour chaque plateforme : protège contre les liens erronés. */
const platformHosts: Record<Platform, string[]> = {
  etsy: ["etsy.com", "www.etsy.com", "etsy.me"],
  payhip: ["payhip.com", "www.payhip.com"],
  gumroad: ["gumroad.com", "www.gumroad.com"],
};

export function isValidPurchaseLink(link: DigitalProduct["purchase"]): boolean {
  if (!link) return false;
  try {
    const url = new URL(link.url);
    if (url.protocol !== "https:") return false;
    const host = url.hostname.toLowerCase();
    return (
      platformHosts[link.platform].includes(host) ||
      // Les boutiques Gumroad utilisent des sous-domaines : vendeur.gumroad.com
      (link.platform === "gumroad" && host.endsWith(".gumroad.com"))
    );
  } catch {
    return false;
  }
}

export type PurchaseState =
  | { type: "order" } // prestation personnalisée → formulaire de commande
  | { type: "buy"; platform: Platform; url: string } // produit numérique en vente
  | { type: "coming-soon" }; // produit numérique pas encore disponible

export function purchaseState(product: Product): PurchaseState {
  if (product.kind === "service") return { type: "order" };
  if (product.ready && product.purchase && isValidPurchaseLink(product.purchase)) {
    return { type: "buy", platform: product.purchase.platform, url: product.purchase.url };
  }
  return { type: "coming-soon" };
}
