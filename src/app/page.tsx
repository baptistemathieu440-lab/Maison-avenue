import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { site } from "@/config/site";
import { products, productsIn, formatPrice } from "@/content/products";
import { portfolio } from "@/content/portfolio";
import { faq } from "@/content/faq";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { ProductCard } from "@/components/shop/ProductCard";
import { PortfolioCard } from "@/components/sections/PortfolioCard";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FaqList } from "@/components/sections/FaqList";
import { CtaBand } from "@/components/sections/CtaBand";
import { Mockup } from "@/components/mockups/Mockup";
import { DemoBadge } from "@/components/ui/Badge";

export const metadata: Metadata = pageMetadata({
  title: `${site.name} · Studio créatif : documents professionnels, CV et templates`,
  description:
    "Studio créatif pour entrepreneurs et particuliers : création de documents professionnels, supports de communication, CV, menus et produits numériques. Prix clairs, délais annoncés.",
  path: "/",
  absoluteTitle: true,
});

const services = products.filter((p) => p.kind === "service");
const digital = productsIn("digital");

const commitments = [
  {
    title: "Des prix affichés",
    text: "Chaque prestation a un prix et un contenu précis. Pas de mauvaise surprise : tout supplément fait l'objet d'un devis préalable.",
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
    text: "Formats écran et impression, nommés clairement, prêts à être partagés ou envoyés à l'imprimeur.",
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
              <ButtonLink href="#services" variant="secondary">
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
            href="/business"
            className="group relative flex min-h-[26rem] flex-col justify-between overflow-hidden bg-night p-8 text-ivory md:p-12"
          >
            <div>
              <p className="eyebrow !text-beige">Maison Avenue Business</p>
              <h3 className="mt-5 max-w-sm text-4xl leading-tight md:text-5xl">Pour les entrepreneurs et les commerces.</h3>
              <p className="mt-5 max-w-md text-beige">
                Supports de présentation, plaquettes, grilles tarifaires, publications et menus : une image
                professionnelle, cohérente sur chaque support.
              </p>
            </div>
            <span className="mt-10 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em]">
              Découvrir Business
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
          <Link
            href="/personal"
            className="group relative flex min-h-[26rem] flex-col justify-between overflow-hidden bg-white p-8 text-night md:p-12"
          >
            <div>
              <p className="eyebrow">Maison Avenue Personal</p>
              <h3 className="mt-5 max-w-sm text-4xl leading-tight md:text-5xl">Pour les particuliers et les étudiants.</h3>
              <p className="mt-5 max-w-md text-taupe-deep">
                CV, lettres, documents de candidature, planners et outils de budget : des documents clairs qui vous
                ressemblent.
              </p>
            </div>
            <span className="mt-10 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em]">
              Découvrir Personal
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </Section>

      {/* ───────── Prestations ───────── */}
      <Section id="services" labelledBy="services-title">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            id="services-title"
            eyebrow="Prestations sur mesure"
            title="Nos services"
            intro="Des prestations au contenu défini, au prix affiché, réalisées à partir de vos informations."
          />
          <ButtonLink href="/boutique?type=service" variant="ghost" className="mb-10 md:mb-14">
            Toutes les prestations
          </ButtonLink>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 3).map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {services.slice(3).map((p) => (
            <li key={p.slug}>
              <Link
                href={`/boutique/${p.slug}`}
                className="group flex items-center justify-between gap-6 border border-line bg-white p-6 transition-colors hover:border-night/40"
              >
                <div>
                  <p className="eyebrow">Personal</p>
                  <h3 className="mt-2 text-2xl">{p.name}</h3>
                  <p className="mt-1 text-sm text-taupe-deep">{p.tagline}</p>
                </div>
                <span className="shrink-0 font-serif text-2xl">{formatPrice(p.price)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ───────── Produits numériques ───────── */}
      <Section tone="night" labelledBy="digital-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader
              id="digital-title"
              dark
              eyebrow="Digital Products"
              title="Des modèles prêts à l'emploi."
              intro="Planners, outils de budget et templates professionnels, à télécharger et à utiliser à votre rythme."
            />
            <ButtonLink href="/produits-numeriques" variant="light">
              Voir les produits numériques
            </ButtonLink>
          </div>
          <ul className="divide-y divide-ivory/10 border-y border-ivory/10 lg:col-span-8">
            {digital.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/boutique/${p.slug}`}
                  className="group flex items-center justify-between gap-6 py-5 transition-colors hover:text-white"
                >
                  <div>
                    <h3 className="text-2xl text-ivory md:text-3xl">{p.name}</h3>
                    <p className="mt-1 text-sm text-beige">{p.tagline}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className="font-serif text-2xl text-ivory">{formatPrice(p.price)}</span>
                    {p.kind === "digital" && !p.ready && (
                      <span className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-beige/80">
                        En préparation
                      </span>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ───────── Portfolio ───────── */}
      <Section labelledBy="portfolio-title">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            id="portfolio-title"
            eyebrow="Portfolio"
            title="Un aperçu du style du studio."
            intro="Ces réalisations sont des concepts de démonstration : ils illustrent la démarche et le niveau de finition, sans représenter de clients réels."
          />
          <ButtonLink href="/portfolio" variant="ghost" className="mb-10 md:mb-14">
            Voir le portfolio
          </ButtonLink>
        </div>
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.slice(0, 3).map((item) => (
            <li key={item.slug}>
              <PortfolioCard item={item} />
            </li>
          ))}
        </ul>
      </Section>

      {/* ───────── Méthode ───────── */}
      <Section tone="beige" labelledBy="methode-title">
        <SectionHeader
          id="methode-title"
          eyebrow="La méthode"
          title="Simple, du premier message au fichier final."
        />
        <ProcessSteps />
      </Section>

      {/* ───────── Engagements ───────── */}
      <Section labelledBy="engagements-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              id="engagements-title"
              eyebrow="Nos engagements"
              title="Ce que vous pouvez attendre du studio."
              intro="Pas de promesse floue : des engagements concrets, repris dans nos conditions de vente."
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

      {/* ───────── FAQ courte ───────── */}
      <Section tone="white" labelledBy="faq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="faq-title" eyebrow="Questions fréquentes" title="Avant de commander." />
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
