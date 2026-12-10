import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { productsIn, purchaseState, formatPrice, type DigitalProduct } from "@/content/products";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Visual } from "@/components/ui/Visual";
import { Badge, DemoBadge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = pageMetadata({
  title: "Produits numériques : agendas, budget et modèles professionnels",
  description:
    "Planificateur de budget, Agenda personnel, Modèle de business plan, Tableau de suivi des ventes et Pack Lancement d'activité : des modèles numériques à télécharger, formats PDF et tableur.",
  path: "/produits-numeriques",
});

const buySteps = [
  { title: "Choisissez", text: "Consultez la fiche : contenu, formats, compatibilité et conditions d'utilisation." },
  { title: "Achetez", text: "Le bouton « Acheter » vous redirige vers la plateforme de vente qui gère le paiement sécurisé." },
  { title: "Téléchargez", text: "La plateforme vous donne accès au fichier après le paiement, selon ses propres modalités." },
  { title: "Utilisez", text: "Imprimez, complétez ou adaptez le modèle, dans le cadre de la licence d'utilisation." },
];

export default function DigitalProductsPage() {
  const items = productsIn("numeriques") as DigitalProduct[];
  const anyAvailable = items.some((p) => purchaseState(p).type === "buy");

  return (
    <>
      <PageHero
        crumbs={[{ label: "Produits numériques", href: "/produits-numeriques" }]}
        eyebrow="Produits numériques"
        title="Des modèles numériques, prêts à servir."
        intro="Agendas, outils de budget et modèles professionnels : le même souci du détail que nos prestations sur mesure, dans des fichiers que vous utilisez à votre rythme."
      >
        {!anyAvailable && (
          <p className="mt-8 max-w-2xl border-l-2 border-slate bg-white px-5 py-4 text-sm leading-relaxed text-night">
            Les produits numériques sont en cours de finalisation. Ils seront mis en vente dès que les fichiers
            définitifs seront prêts. Vous pouvez demander à être prévenu depuis chaque fiche.
          </p>
        )}
      </PageHero>

      <Section labelledBy="catalogue-digital">
        <h2 id="catalogue-digital" className="sr-only">
          Catalogue des produits numériques
        </h2>
        <ul className="space-y-6">
          {items.map((p) => {
            const state = purchaseState(p);
            return (
              <li key={p.slug}>
                <article className="grid gap-0 bg-white md:grid-cols-12">
                  <div className="relative md:col-span-5">
                    <Visual mockup={p.visual.mockup} image={p.visual.image} alt={p.visual.alt} className="h-full" sizes="(min-width: 768px) 40vw, 100vw" />
                    <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                      {!p.visual.image && <DemoBadge />}
                      {state.type === "coming-soon" && <Badge tone="dark">En préparation</Badge>}
                    </div>
                  </div>
                  <div className="flex flex-col p-6 md:col-span-7 md:p-10">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h3 className="text-3xl md:text-4xl">{p.name}</h3>
                      <p className="font-serif text-3xl">{formatPrice(p.price)}</p>
                    </div>
                    <p className="mt-3 leading-relaxed text-taupe-deep">{p.description}</p>
                    <dl className="mt-6 grid gap-5 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="eyebrow mb-2">Contenu</dt>
                        <dd>
                          <ul className="space-y-1">
                            {p.includes.map((i) => (
                              <li key={i}>{i}</li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                      <div>
                        <dt className="eyebrow mb-2">Formats</dt>
                        <dd>
                          <ul className="space-y-1">
                            {p.formats.map((f) => (
                              <li key={f}>{f}</li>
                            ))}
                          </ul>
                        </dd>
                        <dt className="eyebrow mb-2 mt-4">Utilisation</dt>
                        <dd>{p.license}</dd>
                      </div>
                    </dl>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <Link href={`/boutique/${p.slug}`} className={buttonClasses(state.type === "buy" ? "primary" : "secondary")}>
                        {state.type === "buy" ? "Voir et acheter" : "Voir la fiche"}
                        <span className="sr-only"> : {p.name}</span>
                      </Link>
                      {state.type === "coming-soon" && (
                        <Link href={`/contact?type=information&produit=${p.slug}`} className={buttonClasses("ghost")}>
                          Être prévenu de sa sortie
                          <span className="sr-only"> : {p.name}</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="beige" labelledBy="achat-title">
        <SectionHeader
          id="achat-title"
          eyebrow="Achat & livraison"
          title="Comment fonctionne l'achat."
          intro="Les produits numériques sont vendus via une plateforme spécialisée (Etsy, Payhip ou Gumroad, selon le produit). Le site ne collecte aucune donnée de paiement."
        />
        <ProcessSteps steps={buySteps} />
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-taupe-deep">
          Au moment de l&apos;achat, la plateforme peut vous demander de consentir à l&apos;accès immédiat au fichier et
          de reconnaître que vous perdez ainsi votre droit de rétractation. Détails dans les{" "}
          <Link href="/cgv#produits-numeriques" className="underline underline-offset-4">
            conditions générales de vente
          </Link>{" "}
          et les{" "}
          <Link href="/licences" className="underline underline-offset-4">
            licences d&apos;utilisation
          </Link>
          .
        </p>
      </Section>

      <CtaBand
        title="Besoin d'une version sur mesure ?"
        text="Un agenda à vos couleurs, un tableau adapté à votre activité : le studio peut le créer pour vous."
        primary={{ label: "Demander un devis", href: "/contact?type=devis&sujet=produit-sur-mesure" }}
        secondary={{ label: "Voir les prestations", href: "/boutique?type=service" }}
      />
    </>
  );
}
