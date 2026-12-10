import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { categoryLabels, products } from "@/content/products";
import { PageHero } from "@/components/sections/PageHero";
import { ProductCard } from "@/components/shop/ProductCard";
import { CatalogFilter, type CatalogItem } from "@/components/shop/CatalogFilter";
import { CtaBand } from "@/components/sections/CtaBand";
import { legal } from "@/content/legal";

export const metadata: Metadata = pageMetadata({
  title: "Boutique : prestations et produits numériques",
  description:
    "Toutes les offres du studio : identité professionnelle, visuels pour réseaux sociaux, menus, CV, Pack Carrière, agendas et modèles. Prix affichés.",
  path: "/boutique",
});

export default function BoutiquePage() {
  const items: CatalogItem[] = products.map((p) => ({
    slug: p.slug,
    categories: p.categories,
    kind: p.kind,
    price: p.price,
    searchText: [p.name, p.tagline, p.description, ...p.includes, ...p.idealFor, ...p.categories.map((c) => categoryLabels[c])].join(" "),
    node: <ProductCard product={p} headingLevel="h2" />,
  }));

  return (
    <>
      <PageHero
        crumbs={[{ label: "Boutique", href: "/boutique" }]}
        eyebrow="Boutique"
        title="Prestations sur mesure et produits numériques."
        intro="Chaque offre précise son contenu, son format de livraison et son délai. Les prestations sont réalisées à partir de vos informations ; les produits numériques sont vendus via une plateforme spécialisée dès leur mise en ligne."
      />
      <section className="bg-ivory pb-20" aria-label="Catalogue">
        <div className="container-page">
          {/* Sans JavaScript ou pendant le chargement, le catalogue complet s'affiche. */}
          <Suspense
            fallback={
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((i) => (
                  <li key={i.slug}>{i.node}</li>
                ))}
              </ul>
            }
          >
            <CatalogFilter items={items} />
          </Suspense>
          <p className="mt-10 text-xs text-taupe-deep">
            Prix de lancement indiqués en euros.{" "}
            {legal.vatMention ?? <span className="placeholder-field">[À COMPLÉTER : mention TVA]</span>}
          </p>
        </div>
      </section>
      <CtaBand
        title="Un besoin qui ne figure pas ici ?"
        text="Décrivez votre projet : le studio vous indiquera s'il peut y répondre et à quelles conditions."
        secondary={null}
      />
    </>
  );
}
