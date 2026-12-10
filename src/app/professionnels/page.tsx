import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { formatPrice, getProduct, productsIn } from "@/content/products";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ExpertiseRow, type Expertise } from "@/components/sections/ExpertiseRow";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ProductCard } from "@/components/shop/ProductCard";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = pageMetadata({
  title: "Professionnels : supports de communication pour entreprises",
  description:
    "Identité professionnelle, visuels pour réseaux sociaux, menus de restaurant, documents commerciaux et présentations : des supports cohérents pour indépendants et petites entreprises.",
  path: "/professionnels",
});

const price = (slug: string) => {
  const p = getProduct(slug);
  return p ? formatPrice(p.price) : undefined;
};

const expertises: Expertise[] = [
  {
    id: "business-identity",
    eyebrow: "Identité professionnelle",
    title: "Une image cohérente, du premier rendez-vous au devis.",
    text: "Présentation, plaquette, grille tarifaire et signature e-mail conçues ensemble. Vos prospects reconnaissent votre entreprise sur chaque support, et vous présentez vos offres avec assurance.",
    benefits: [
      "Un langage visuel commun à tous vos documents",
      "Des offres et des tarifs présentés sans ambiguïté",
      "Des fichiers prêts pour l'écran et l'impression",
    ],
    mockup: "identity",
    alt: "Concept d'identité professionnelle : plaquette, cartes et palette",
    price: price("pack-identite-pro"),
    cta: { label: "Voir le Pack Identité Pro", href: "/boutique/pack-identite-pro" },
  },
  {
    id: "social-media",
    eyebrow: "Réseaux sociaux",
    title: "Des publications qui se reconnaissent au premier coup d'œil.",
    text: "Dix visuels pensés comme une série, avec leurs légendes. Vous publiez régulièrement, sans chercher l'inspiration à chaque fois, et votre compte gagne en cohérence.",
    benefits: [
      "Une grille graphique réutilisable",
      "Des légendes rédigées à partir de vos messages",
      "Des formats adaptés à votre plateforme",
    ],
    mockup: "social",
    alt: "Concept de grille de publications pour un studio fictif",
    price: price("pack-reseaux-sociaux"),
    cta: { label: "Voir le Pack Réseaux sociaux", href: "/boutique/pack-reseaux-sociaux" },
  },
  {
    id: "restaurant-menu",
    eyebrow: "Restaurants et menus",
    title: "Une carte qui donne envie, et qui se lit facilement.",
    text: "Catégories claires, prix alignés, allergènes indiqués : vos clients choisissent plus vite, votre carte reflète l'esprit de votre établissement. Une version smartphone est incluse.",
    benefits: [
      "Une hiérarchie qui guide le regard",
      "Une version impression et une version numérique",
      "Une mise à jour ultérieure des prix possible, sur devis",
    ],
    mockup: "menu",
    alt: "Concept de menu pour un bistrot fictif, version papier et smartphone",
    price: price("pack-menu-restaurant"),
    cta: { label: "Voir le Pack Menu Restaurant", href: "/boutique/pack-menu-restaurant" },
  },
  {
    id: "documents-commerciaux",
    eyebrow: "Documents commerciaux",
    title: "Plaquettes, grilles tarifaires, fiches produits.",
    text: "Besoin d'un document précis plutôt que d'un pack complet ? Le studio réalise vos supports commerciaux à l'unité, sur devis, avec le même niveau de finition.",
    benefits: [
      "Un devis précis avant tout engagement",
      "Le même soin que pour les packs",
      "Une série de corrections incluse",
    ],
    mockup: "brochure",
    alt: "Concept de plaquette commerciale recto-verso pour un cabinet fictif",
    cta: { label: "Demander un devis", href: "/contact?type=devis&sujet=documents-commerciaux" },
  },
  {
    id: "presentations",
    eyebrow: "Présentations professionnelles",
    title: "Des présentations claires pour convaincre.",
    text: "Lancement d'offre, rendez-vous client, recherche de financement : une présentation structurée, lisible et élégante, construite à partir de votre contenu.",
    benefits: [
      "Une structure qui sert votre message",
      "Des chiffres et des étapes mis en valeur",
      "Un format 16:9 prêt à projeter ou à envoyer",
    ],
    mockup: "presentation",
    alt: "Concept de présentation professionnelle au format 16:9",
    cta: { label: "Demander un devis", href: "/contact?type=devis&sujet=presentation" },
    secondary: { label: "Incluse dans le Pack Identité Pro", href: "/boutique/pack-identite-pro" },
  },
];

export default function BusinessPage() {
  const tools = productsIn("numeriques").filter((p) => p.categories.includes("pro"));
  return (
    <>
      <PageHero
        tone="night"
        crumbs={[{ label: "Professionnels", href: "/professionnels" }]}
        eyebrow="Maison Avenue Pro"
        title="Des supports à la hauteur de votre activité."
        intro="Pour les entrepreneurs, indépendants, commerçants, restaurateurs et petites entreprises : des documents et des visuels qui présentent votre travail avec clarté et professionnalisme."
      >
        <nav aria-label="Prestations pour les professionnels" className="mt-10 flex flex-wrap gap-2">
          {expertises.map((e) => (
            <Link
              key={e.id}
              href={`#${e.id}`}
              className="rounded-full border border-ivory/25 px-4 py-2 text-sm text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-night"
            >
              {e.eyebrow}
            </Link>
          ))}
        </nav>
      </PageHero>

      <Section labelledBy="expertises-title">
        <h2 id="expertises-title" className="sr-only">
          Prestations pour les professionnels
        </h2>
        <div className="divide-y divide-line">
          {expertises.map((e, i) => (
            <ExpertiseRow key={e.id} item={e} reverse={i % 2 === 1} />
          ))}
        </div>
      </Section>

      <Section tone="night" labelledBy="business-method">
        <SectionHeader
          id="business-method"
          dark
          eyebrow="Comment ça se passe"
          title="Un processus clair, sans réunion interminable."
        />
        <ProcessSteps dark />
      </Section>

      <Section tone="beige" labelledBy="business-tools">
        <SectionHeader
          id="business-tools"
          eyebrow="Outils numériques"
          title="Des modèles pour piloter votre activité."
          intro="Business plan et suivi des ventes : des modèles à télécharger, à compléter à votre rythme."
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title="Parlons de votre entreprise."
        text="Présentez votre activité et vos besoins : vous recevez une proposition claire, avec un prix et un délai."
        primary={{ label: "Demander un devis", href: "/contact?type=devis" }}
      />
    </>
  );
}
