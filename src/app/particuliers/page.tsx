import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { formatPrice, getProduct, productsIn, type ServiceProduct } from "@/content/products";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ProductCard } from "@/components/shop/ProductCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { Visual } from "@/components/ui/Visual";
import { DemoBadge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";

export const metadata: Metadata = pageMetadata({
  title: "Particuliers : création de CV, lettres et agendas",
  description:
    "Création de CV professionnel, Pack Carrière avec lettre de motivation et suivi de candidatures, agendas et outils de budget pour les particuliers et étudiants.",
  path: "/particuliers",
});

const profiles = [
  {
    title: "Vous cherchez votre premier emploi",
    text: "Un CV clair qui valorise vos formations, vos stages et vos engagements.",
  },
  {
    title: "Vous changez de poste ou de métier",
    text: "Une mise en forme qui fait ressortir vos compétences transférables.",
  },
  {
    title: "Vous voulez vous organiser",
    text: "Des agendas et des outils de budget simples, pensés pour durer.",
  },
];

const comparisonRows = [
  { label: "CV professionnel mis en page", cv: true, bundle: true },
  { label: "Mise en valeur des compétences", cv: true, bundle: true },
  { label: "Lettre de motivation assortie, modifiable", cv: false, bundle: true },
  { label: "Modèle de suivi des candidatures", cv: false, bundle: true },
  { label: "Présentation graphique commune", cv: false, bundle: true },
];

const personalDocs = [
  {
    title: "Présentation personnelle",
    text: "Un document de quelques pages pour présenter votre parcours, un projet ou votre candidature à une formation.",
  },
  {
    title: "Documents de candidature",
    text: "Dossier de candidature, portfolio étudiant, lettre de recommandation à mettre en forme.",
  },
  {
    title: "Organisation sur mesure",
    text: "Un agenda ou un tableau adapté à votre rythme, à vos études ou à un projet précis.",
  },
];

export default function PersonalPage() {
  const cv = getProduct("cv-signature") as ServiceProduct;
  const bundle = getProduct("pack-carriere") as ServiceProduct;
  const tools = productsIn("numeriques").filter((p) => p.categories.includes("particuliers"));

  return (
    <>
      <PageHero
        tone="beige"
        crumbs={[{ label: "Particuliers", href: "/particuliers" }]}
        eyebrow="Maison Avenue Particuliers"
        title={
          <>
            Des documents qui vous <em className="italic text-slate">ressemblent</em>.
          </>
        }
        intro="Pour les particuliers et les étudiants : un CV qui se lit en un instant, des candidatures cohérentes et des outils pour organiser votre quotidien."
      />

      {/* Pour qui */}
      <Section tone="white" labelledBy="profils-title">
        <h2 id="profils-title" className="sr-only">
          Pour qui
        </h2>
        <ul className="grid gap-8 md:grid-cols-3">
          {profiles.map((p, i) => (
            <li key={p.title} className="flex gap-5">
              <span className="font-serif text-4xl text-taupe" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3 className="text-2xl">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-taupe-deep">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Carrière */}
      <Section labelledBy="carriere-title">
        <SectionHeader
          id="carriere-title"
          eyebrow="Carrière"
          title="CV Signature ou Pack Carrière ?"
          intro="Deux formules, un même soin. Choisissez selon l'étape de votre recherche."
        />
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <Visual mockup="career" alt="Concept de CV, lettre de motivation et tableau de suivi assortis" sizes="(min-width: 1024px) 40vw, 100vw" />
            <div className="absolute left-3 top-3">
              <DemoBadge />
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[30rem] border-collapse text-left">
                <caption className="sr-only">Comparaison entre CV Signature et Pack Carrière</caption>
                <thead>
                  <tr className="border-b border-night/80">
                    <th scope="col" className="py-4 pr-4 text-sm font-semibold text-taupe-deep">
                      Inclus
                    </th>
                    <th scope="col" className="px-4 py-4 text-center">
                      <span className="block font-serif text-2xl font-normal">{cv.name}</span>
                      <span className="text-sm font-semibold">{formatPrice(cv.price)}</span>
                    </th>
                    <th scope="col" className="bg-night px-4 py-4 text-center text-ivory">
                      <span className="block font-serif text-2xl font-normal">{bundle.name}</span>
                      <span className="text-sm font-semibold">{formatPrice(bundle.price)}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((r) => (
                    <tr key={r.label} className="border-b border-line">
                      <th scope="row" className="py-4 pr-4 text-sm font-normal">
                        {r.label}
                      </th>
                      {[r.cv, r.bundle].map((v, i) => (
                        <td key={i} className={`px-4 py-4 text-center ${i === 1 ? "bg-white" : ""}`}>
                          {v ? (
                            <Check size={18} className="mx-auto text-slate" aria-label="Inclus" />
                          ) : (
                            <Minus size={18} className="mx-auto text-taupe" aria-label="Non inclus" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr className="border-b border-line">
                    <th scope="row" className="py-4 pr-4 text-sm font-normal">
                      Délai indicatif
                    </th>
                    <td className="px-4 py-4 text-center text-sm">{cv.leadTime}</td>
                    <td className="bg-white px-4 py-4 text-center text-sm">{bundle.leadTime}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-4 pr-4 text-sm font-normal">
                      Corrections incluses
                    </th>
                    <td className="px-4 py-4 text-center text-sm">{cv.revisions}</td>
                    <td className="bg-white px-4 py-4 text-center text-sm">{bundle.revisions}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Link href={`/boutique/${cv.slug}`} className={buttonClasses("secondary")}>
                Découvrir le {cv.name}
              </Link>
              <Link href={`/boutique/${bundle.slug}`} className={buttonClasses("primary")}>
                Découvrir le {bundle.name}
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Organisation */}
      <Section tone="beige" labelledBy="organisation-title">
        <SectionHeader
          id="organisation-title"
          eyebrow="Organisation & budget"
          title="Des outils simples pour le quotidien."
          intro="Agenda et planificateur de budget à télécharger : épurés, pratiques, faits pour être utilisés."
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </Section>

      {/* Documents personnels */}
      <Section tone="white" labelledBy="docs-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              id="docs-title"
              eyebrow="Sur mesure"
              title="Documents personnels."
              intro="Un besoin particulier ? Ces documents sont réalisés sur devis, avec une série de corrections incluse."
            />
            <Link href="/contact?type=devis&sujet=document-personnel" className={buttonClasses("primary")}>
              Demander un devis
            </Link>
          </div>
          <ul className="divide-y divide-line border-y border-line lg:col-span-7">
            {personalDocs.map((d) => (
              <li key={d.title} className="py-6">
                <h3 className="text-2xl">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-taupe-deep">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand
        title="Prêt à mettre votre parcours en valeur ?"
        text="Envoyez votre CV actuel : le studio vous confirme le contenu, le délai et le prix avant de commencer."
        primary={{ label: "Commander un CV", href: "/contact?type=commande&produit=cv-signature" }}
        secondary={{ label: "Poser une question", href: "/contact" }}
      />
    </>
  );
}
