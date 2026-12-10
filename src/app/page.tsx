import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { site } from "@/config/site";
import { products, formatPrice } from "@/content/products";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/CtaBand";
import { Mockup } from "@/components/mockups/Mockup";
import { DemoBadge } from "@/components/ui/Badge";
import type { MockupKind } from "@/components/mockups/types";

export const metadata: Metadata = pageMetadata({
  title: `${site.name} · Studio créatif : documents professionnels, CV et modèles`,
  description:
    "Studio créatif pour entrepreneurs et particuliers : création de documents professionnels, supports de communication, CV, menus et produits numériques. Prix clairs, délais annoncés.",
  path: "/",
  absoluteTitle: true,
});

const minServicePrice = Math.min(...products.filter((p) => p.kind === "service").map((p) => p.price));

const entries: { title: string; text: string; cta: string; href: string; mockup: MockupKind; alt: string }[] = [
  {
    title: "Prestations sur mesure",
    text: `Identité, réseaux sociaux, menus, CV : des créations réalisées à partir de vos informations, à partir de ${formatPrice(minServicePrice)}.`,
    cta: "Voir les prestations",
    href: "/boutique?type=service",
    mockup: "identity",
    alt: "Aperçu de supports professionnels créés sur mesure",
  },
  {
    title: "Produits numériques",
    text: "Agendas, budget et modèles professionnels, à télécharger et à utiliser à votre rythme.",
    cta: "Voir les produits",
    href: "/produits-numeriques",
    mockup: "planner",
    alt: "Aperçu d'un agenda numérique",
  },
  {
    title: "Portfolio",
    text: "Un aperçu du style et du niveau de finition du studio, projet par projet.",
    cta: "Voir le portfolio",
    href: "/portfolio",
    mockup: "brochure",
    alt: "Aperçu d'une plaquette commerciale",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden bg-ivory" aria-labelledby="hero-title">
        <div className="container-page grid items-center gap-12 pb-16 pt-12 md:pb-24 md:pt-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="eyebrow animate-rise">{site.positioning}</p>
            <h1 id="hero-title" className="animate-rise mt-6 text-[2.9rem] leading-[1.02] text-night sm:text-6xl lg:text-[4.6rem]">
              Des créations pensées pour <em className="font-serif italic text-slate">valoriser</em> vos projets.
            </h1>
            <p className="animate-rise-delay mt-7 max-w-xl text-lg leading-relaxed text-taupe-deep">
              Documents professionnels, supports de communication et ressources digitales : {site.displayName} donne
              forme à vos idées avec élégance, et soigne chaque détail jusqu&apos;au fichier final.
            </p>
            <div className="animate-rise-delay mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/boutique">Découvrir les créations</ButtonLink>
              <ButtonLink href="/boutique?type=service" variant="secondary">
                Nos services
              </ButtonLink>
            </div>
          </div>
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 overflow-hidden bg-beige">
                <Mockup kind="identity" alt="Aperçu d'une identité professionnelle : plaquette, cartes et palette" className="aspect-[4/3] w-full" />
              </div>
              <div className="overflow-hidden bg-beige">
                <Mockup kind="cv" alt="Aperçu d'un CV mis en page" className="aspect-[4/3] w-full" />
              </div>
              <div className="overflow-hidden bg-beige">
                <Mockup kind="social" alt="Aperçu de publications pour les réseaux sociaux" className="aspect-[4/3] w-full" />
              </div>
            </div>
            <div className="absolute left-3 top-3">
              <DemoBadge />
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Deux univers ───────── */}
      <Section tone="beige" labelledBy="univers-title">
        <SectionHeader
          id="univers-title"
          eyebrow="Deux univers"
          title="Une même exigence, pour votre activité comme pour vous."
        />
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/professionnels"
            className="group relative flex min-h-[26rem] flex-col justify-between overflow-hidden bg-night p-8 text-ivory md:p-12"
          >
            <div>
              <p className="eyebrow !text-beige">Maison Avenue Pro</p>
              <h3 className="mt-5 max-w-sm text-4xl leading-tight md:text-5xl">Pour les entrepreneurs et les commerces.</h3>
              <p className="mt-5 max-w-md text-beige">
                Supports de présentation, plaquettes, grilles tarifaires, publications et menus : une image
                professionnelle, cohérente sur chaque support.
              </p>
            </div>
            <span className="mt-10 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em]">
              Découvrir l&apos;offre Professionnels
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
          <Link
            href="/particuliers"
            className="group relative flex min-h-[26rem] flex-col justify-between overflow-hidden bg-white p-8 text-night md:p-12"
          >
            <div>
              <p className="eyebrow">Maison Avenue Particuliers</p>
              <h3 className="mt-5 max-w-sm text-4xl leading-tight md:text-5xl">Pour les particuliers et les étudiants.</h3>
              <p className="mt-5 max-w-md text-taupe-deep">
                CV, lettres, documents de candidature, agendas et outils de budget : des documents clairs qui vous
                ressemblent.
              </p>
            </div>
            <span className="mt-10 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em]">
              Découvrir l&apos;offre Particuliers
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </Section>

      {/* ───────── Par où commencer ───────── */}
      <Section labelledBy="start-title">
        <SectionHeader id="start-title" eyebrow="Par où commencer" title="Trouvez ce qu'il vous faut." />
        <ul className="grid gap-6 md:grid-cols-3">
          {entries.map((e) => (
            <li key={e.href}>
              <Link
                href={e.href}
                className="group flex h-full flex-col bg-white transition-shadow duration-500 hover:shadow-[0_24px_50px_-30px_rgba(29,45,64,0.35)]"
              >
                <div className="relative overflow-hidden">
                  <Mockup kind={e.mockup} alt={e.alt} className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-[1.02]" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-3xl">{e.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-taupe-deep">{e.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-night">
                    {e.cta}
                    <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-taupe-deep">
          Les aperçus sont des concepts de démonstration.{" "}
          <Link href="/comment-ca-marche" className="text-night underline underline-offset-4">
            Comment se passe une commande ?
          </Link>
        </p>
      </Section>

      {/* ───────── Guide ───────── */}
      <section className="bg-beige-soft py-14 md:py-20" aria-labelledby="guide-title">
        <div className="container-page flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Vous hésitez ?</p>
            <h2 id="guide-title" className="mt-4 text-4xl md:text-5xl">
              Trouvez votre offre en 3 questions.
            </h2>
            <p className="mt-4 text-taupe-deep">
              Pour qui, pour quoi, sur mesure ou à télécharger : moins d&apos;une minute pour savoir quoi choisir, sans
              inscription.
            </p>
          </div>
          <Link href="/trouver-mon-offre" className={buttonClasses("primary", "shrink-0")}>
            Lancer le guide
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
