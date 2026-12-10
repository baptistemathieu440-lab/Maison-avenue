import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SelectionList } from "@/components/selection/SelectionList";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Ma sélection",
    description: "Les offres que vous avez mises de côté, pour les comparer et demander un devis en une fois.",
    path: "/ma-selection",
  }),
  robots: { index: false, follow: true },
};

export default function SelectionPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Ma sélection", href: "/ma-selection" }]}
        eyebrow="Ma sélection"
        title="Les offres que vous avez mises de côté."
        intro="Votre sélection est enregistrée uniquement sur cet appareil, dans votre navigateur. Elle n'est transmise au studio que si vous envoyez une demande de devis."
      />
      <section className="bg-ivory pb-20" aria-label="Offres sélectionnées">
        <div className="container-page">
          <SelectionList />
        </div>
      </section>
    </>
  );
}
