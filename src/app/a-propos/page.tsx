import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { CtaBand } from "@/components/sections/CtaBand";
import { Mockup } from "@/components/mockups/Mockup";

export const metadata: Metadata = pageMetadata({
  title: "À propos : un studio créatif accessible et exigeant",
  description:
    "Maison Avenue est un studio créatif qui conçoit des documents professionnels, des supports de communication et des produits numériques, avec une attention particulière aux détails.",
  path: "/a-propos",
});

const principles = [
  {
    title: "L'attention aux détails",
    text: "Un alignement juste, une hiérarchie lisible, une typographie choisie : ce sont ces détails qui rendent un document crédible. Ils ne sont jamais laissés au hasard.",
  },
  {
    title: "La personnalisation",
    text: "Chaque création part de vos informations, de votre activité et de votre manière de parler. Les modèles servent de point de départ, jamais de résultat final.",
  },
  {
    title: "La simplicité",
    text: "Un formulaire, une proposition claire, une première version, une série de corrections, des fichiers prêts à l'emploi. Pas de jargon, pas d'étapes inutiles.",
  },
  {
    title: "L'utile avant le décoratif",
    text: "Un beau document doit d'abord servir : se lire vite, convaincre, organiser. L'esthétique est au service de l'usage.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "À propos", href: "/a-propos" }]}
        eyebrow="Le studio"
        title={
          <>
            {site.tagline.replace(".", "")}
            <span className="text-taupe">.</span>
          </>
        }
        intro={`${site.displayName} est un studio créatif accessible et exigeant. Il conçoit des documents professionnels, des supports de communication et des produits numériques pour les entrepreneurs, les petites entreprises et les particuliers.`}
      />

      <Section tone="white" labelledBy="philosophie-title">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeader
              id="philosophie-title"
              eyebrow="Philosophie"
              title="Des supports esthétiques, et surtout utiles."
            />
            <div className="space-y-5 leading-relaxed text-taupe-deep">
              <p>
                Une plaquette, un menu ou un CV est souvent le premier contact avec votre travail. Il mérite le même
                soin qu&apos;une identité de grande marque, sans la complexité ni le budget qui vont avec.
              </p>
              <p>
                C&apos;est l&apos;idée de {site.displayName} : rendre accessibles des créations soignées, aux contenus
                clairement définis et aux prix affichés, pour que chacun puisse présenter ses projets avec assurance.
              </p>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden bg-beige">
              <Mockup kind="brochure" alt="Plaquette illustrant le style éditorial du studio" className="aspect-[4/3] w-full" />
            </div>
          </div>
        </div>
      </Section>

      <Section labelledBy="principes-title">
        <SectionHeader id="principes-title" eyebrow="Ce qui nous guide" title="Quatre principes, sur chaque projet." />
        <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {principles.map((p, i) => (
            <li key={p.title} className="border-t border-night/80 pt-6">
              <span className="font-serif text-xl text-taupe-deep" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-3xl">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-taupe-deep">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="beige" labelledBy="processus-title">
        <SectionHeader id="processus-title" eyebrow="Le processus" title="Simple, du premier message au fichier final." />
        <ProcessSteps />
      </Section>

      <CtaBand />
    </>
  );
}
