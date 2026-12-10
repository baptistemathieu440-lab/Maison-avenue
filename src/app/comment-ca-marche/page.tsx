import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Check } from "lucide-react";
import { faq } from "@/content/faq";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FaqList } from "@/components/sections/FaqList";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = pageMetadata({
  title: "Comment ça marche : commande, délais et engagements",
  description:
    "Comment commander une prestation Maison Avenue : les étapes, les délais, les corrections incluses et les engagements du studio.",
  path: "/comment-ca-marche",
});

const commitments = [
  {
    title: "Des prix affichés",
    text: "Chaque prestation a un prix et un contenu précis. Tout supplément fait l'objet d'un devis préalable.",
  },
  {
    title: "Une série de corrections incluse",
    text: "Vos retours sont pris en compte sur la première version, sans frais supplémentaires.",
  },
  {
    title: "Des délais annoncés",
    text: "Un délai indicatif figure sur chaque fiche, de 3 à 10 jours ouvrés selon la prestation.",
  },
  {
    title: "Des fichiers prêts à l'emploi",
    text: "Formats écran et impression, prêts à être partagés ou envoyés à l'imprimeur.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Comment ça marche", href: "/comment-ca-marche" }]}
        eyebrow="Le studio"
        title="Simple, du premier message au fichier final."
        intro="Quatre étapes, un prix connu à l'avance et aucun paiement avant votre accord."
      />

      <Section tone="beige" labelledBy="etapes-title">
        <h2 id="etapes-title" className="sr-only">
          Les étapes
        </h2>
        <ProcessSteps />
      </Section>

      <Section labelledBy="engagements-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              id="engagements-title"
              eyebrow="Nos engagements"
              title="Ce que vous pouvez attendre du studio."
              intro="Des engagements concrets, repris dans nos conditions de vente."
            />
          </div>
          <ul className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            {commitments.map((c) => (
              <li key={c.title} className="border-t border-night/80 pt-5">
                <Check size={18} aria-hidden="true" className="text-slate" />
                <h3 className="mt-3 text-2xl">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-taupe-deep">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="white" labelledBy="questions-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="questions-title" eyebrow="Questions fréquentes" title="Avant de commander." />
            <ButtonLink href="/faq" variant="ghost">
              Toutes les questions
            </ButtonLink>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={[faq[0], faq[2], faq[3], faq[5]]} />
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
