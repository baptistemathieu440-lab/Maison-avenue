import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { portfolio, portfolioCategories } from "@/content/portfolio";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { PortfolioCard } from "@/components/sections/PortfolioCard";
import { PortfolioFilter } from "@/components/sections/PortfolioFilter";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio : plaquettes, identités, CV, menus et présentations",
  description:
    "Exemples de créations du studio : plaquettes commerciales, identités graphiques, CV, menus, publications Instagram et présentations. Concepts de démonstration.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  const hasDemo = portfolio.some((p) => p.demo);
  return (
    <>
      <PageHero
        crumbs={[{ label: "Portfolio", href: "/portfolio" }]}
        eyebrow="Portfolio"
        title="Le style du studio, en images."
        intro="Plaquettes, identités, CV, menus, publications et présentations : un aperçu de la démarche et du niveau de finition."
      >
        {hasDemo && (
          <p className="mt-8 max-w-2xl border-l-2 border-slate bg-white px-5 py-4 text-sm leading-relaxed text-night">
            Les projets marqués « Concept de démonstration » ont été imaginés pour illustrer le savoir-faire du studio.
            Les marques et les personnes qui y figurent sont fictives.
          </p>
        )}
      </PageHero>
      <Section labelledBy="realisations">
        <h2 id="realisations" className="sr-only">
          Réalisations
        </h2>
        <PortfolioFilter
          categories={portfolioCategories.filter((c) => portfolio.some((p) => p.category === c))}
          items={portfolio.map((item) => ({
            slug: item.slug,
            category: item.category,
            node: <PortfolioCard item={item} />,
          }))}
        />
      </Section>
      <CtaBand
        title="Votre projet pourrait être le suivant."
        text="Décrivez ce dont vous avez besoin : le studio vous propose une approche adaptée."
        primary={{ label: "Démarrer un projet", href: "/contact?type=devis" }}
      />
    </>
  );
}
