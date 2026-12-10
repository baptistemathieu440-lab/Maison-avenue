import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { OfferFinder } from "@/components/guide/OfferFinder";

export const metadata: Metadata = pageMetadata({
  title: "Trouver mon offre en 3 questions",
  description:
    "Professionnel ou particulier, sur mesure ou modèle à télécharger : répondez à 3 questions et découvrez l'offre Maison Avenue la plus adaptée.",
  path: "/trouver-mon-offre",
});

export default function OfferFinderPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Trouver mon offre", href: "/trouver-mon-offre" }]}
        eyebrow="Guide"
        title="Trouvez la bonne offre en 3 questions."
        intro="Vous hésitez entre plusieurs offres ? Répondez à trois questions simples : nous vous indiquons celle qui correspond le mieux à votre besoin. Cela prend moins d'une minute, sans inscription."
      />
      <section className="bg-ivory pb-24" aria-label="Questionnaire">
        <div className="container-page">
          <OfferFinder />
        </div>
      </section>
    </>
  );
}
