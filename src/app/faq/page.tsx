import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { faq } from "@/content/faq";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { FaqSearch } from "@/components/sections/FaqSearch";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "FAQ : commandes, délais, formats et remboursements",
  description:
    "Réponses aux questions fréquentes : commander une prestation, délais, corrections, formats livrés, achat de produits numériques, droits d'utilisation et remboursements.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "FAQ", href: "/faq" }]}
        eyebrow="Questions fréquentes"
        title="Tout savoir avant de commander."
        intro={
          <>
            Vous ne trouvez pas votre réponse ?{" "}
            <Link href="/contact" className="text-night underline underline-offset-4">
              Écrivez au studio
            </Link>
            .
          </>
        }
      />
      <Section tone="white" className="!pt-10">
        <div className="max-w-4xl">
          <FaqSearch items={faq} />
        </div>
      </Section>
      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
    </>
  );
}
