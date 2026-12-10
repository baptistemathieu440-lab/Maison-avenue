import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Clock, FileText, RefreshCw, Minus, Users } from "lucide-react";
import {
  bundleSeparatePrice,
  categoryLabels,
  formatPrice,
  getProduct,
  platformLabels,
  products,
  purchaseState,
  type Product,
} from "@/content/products";
import { commerce } from "@/config/commerce";
import { absoluteUrl, site } from "@/config/site";
import { legal } from "@/content/legal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Visual } from "@/components/ui/Visual";
import { Badge, DemoBadge } from "@/components/ui/Badge";
import { PurchaseActions } from "@/components/shop/PurchaseActions";
import { ProductCard } from "@/components/shop/ProductCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqList } from "@/components/sections/FaqList";
import { FavoriteButton } from "@/components/selection/FavoriteButton";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/boutique/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({
    title: product.seo.title,
    description: product.seo.description,
    path: `/boutique/${product.slug}`,
  });
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-8 md:grid md:grid-cols-12 md:gap-8">
      <h2 className="mb-4 text-2xl md:col-span-4 md:mb-0">{title}</h2>
      <div className="leading-relaxed text-night md:col-span-8">{children}</div>
    </section>
  );
}

function Fact({ icon: Icon, label, children }: { icon: typeof Clock; label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="flex items-center gap-2 text-taupe-deep">
        <Icon size={16} aria-hidden="true" className="text-slate" />
        {label}
      </dt>
      <dd className="mt-1 pl-6 font-semibold">{children}</dd>
    </div>
  );
}

function List({ items, icon = "check" }: { items: string[]; icon?: "check" | "minus" }) {
  const Icon = icon === "check" ? Check : Minus;
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <Icon size={18} aria-hidden="true" className={`mt-0.5 shrink-0 ${icon === "check" ? "text-slate" : "text-taupe"}`} />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

function structuredData(product: Product) {
  const state = purchaseState(product);
  const url = absoluteUrl(`/boutique/${product.slug}`);
  if (product.kind === "service") {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      name: product.name,
      description: product.description,
      url,
      serviceType: categoryLabels[product.categories[0]],
      provider: { "@id": `${site.url}/#organization` },
      areaServed: "FR",
      offers: { "@type": "Offer", price: product.price, priceCurrency: "EUR", url },
    };
  }
  // Produit numérique : l'offre n'est déclarée que si le produit est réellement en vente.
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    url,
    brand: { "@type": "Brand", name: site.name },
    ...(state.type === "buy"
      ? {
          offers: {
            "@type": "Offer",
            price: product.price,
            priceCurrency: "EUR",
            url: state.url,
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };
}

export default async function ProductPage({ params }: PageProps<"/boutique/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const state = purchaseState(product);
  const isService = product.kind === "service";
  const separate = product.kind === "digital" ? bundleSeparatePrice(product) : null;
  const related = products
    .filter((p) => p.slug !== product.slug && p.categories.some((c) => product.categories.includes(c)))
    .slice(0, 3);

  return (
    <>
      <div className="bg-ivory pt-8">
        <div className="container-page">
          <Breadcrumbs
            items={[
              { label: "Boutique", href: "/boutique" },
              { label: product.name, href: `/boutique/${product.slug}` },
            ]}
          />
        </div>
      </div>

      <article className="bg-ivory pb-20 pt-8 md:pt-12">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Visuel */}
            <div className="lg:col-span-7">
              <div className="lg:sticky lg:top-28">
                <div className="relative">
                  <Visual
                    mockup={product.visual.mockup}
                    image={product.visual.image}
                    alt={product.visual.alt}
                    priority
                    sizes="(min-width: 1024px) 58vw, 100vw"
                  />
                  <div className="absolute left-3 top-3 flex gap-2">
                    {!product.visual.image && <DemoBadge />}
                    {state.type === "coming-soon" && <Badge tone="dark">En préparation</Badge>}
                  </div>
                </div>
                {!product.visual.image && (
                  <p className="mt-3 text-xs text-taupe-deep">
                    Aperçu illustratif : le rendu final est adapté à vos contenus et à votre identité.
                  </p>
                )}
              </div>
            </div>

            {/* Résumé et achat */}
            <div className="lg:col-span-5">
              <p className="eyebrow">
                {product.categories.map((c) => categoryLabels[c]).join(" · ")}
              </p>
              <h1 className="mt-4 text-5xl leading-[1.04] md:text-6xl">{product.name}</h1>
              <p className="mt-4 text-lg leading-relaxed text-taupe-deep">{product.tagline}</p>

              {product.idealFor.length > 0 && (
                <div className="mt-6 bg-white p-5">
                  <p className="flex items-center gap-2 text-sm font-semibold text-night">
                    <Users size={16} aria-hidden="true" className="text-slate" />
                    Idéal pour
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-taupe-deep">
                    {product.idealFor.map((i) => (
                      <li key={i} className="flex gap-2">
                        <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-slate" />
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-8 flex items-baseline gap-3">
                <p className="font-serif text-5xl text-night">
                  <span className="sr-only">Prix : </span>
                  {formatPrice(product.price)}
                </p>
                {separate && separate > product.price && (
                  <p className="text-sm text-taupe-deep">
                    au lieu de {formatPrice(separate)} si achetés séparément
                  </p>
                )}
              </div>
              <p className="mt-1 text-xs text-taupe-deep">
                {isService ? "Prix de lancement. " : ""}
                {legal.vatMention ?? <span className="placeholder-field">[À COMPLÉTER : mention TVA]</span>}
              </p>

              <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-line py-6 text-sm sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {isService ? (
                  <>
                    <Fact icon={Clock} label="Délai indicatif">
{product.leadTime}
</Fact>
                    <Fact icon={RefreshCw} label="Corrections incluses">
{product.revisions} {product.revisions > 1 ? "séries" : "série"}
</Fact>
                    <Fact icon={FileText} label="Livraison">
Fichiers numériques
</Fact>
                  </>
                ) : (
                  <>
                    <Fact icon={FileText} label="Format">
{product.formats[0]}
</Fact>
                    <Fact icon={Clock} label="Livraison">
{state.type === "buy" ? `Par ${platformLabels[state.platform]}` : "Dès la mise en vente"}
</Fact>
                    <Fact icon={RefreshCw} label="Personnalisation">
Modèle standard
</Fact>
                  </>
                )}
              </dl>

              <div className="mt-8">
                <PurchaseActions slug={product.slug} name={product.name} state={state} />
                <FavoriteButton slug={product.slug} name={product.name} variant="full" className="mt-3 w-full" />
              </div>

              {isService && (
                <p className="mt-5 text-xs leading-relaxed text-taupe-deep">
                  Votre demande n&apos;engage à rien : le studio vous confirme le contenu, le délai et le prix avant tout
                  paiement. {commerce.paymentTiming}
                </p>
              )}
            </div>
          </div>

          {/* Détail */}
          <div className="mt-16 md:mt-24">
            <Block title="Présentation">
              <p>{product.description}</p>
            </Block>
            <Block title="Objectif">
              <p>{product.purpose}</p>
            </Block>
            <Block title="Contenu inclus">
              <List items={product.includes} />
            </Block>
            {isService && product.steps.length > 0 && (
              <Block title="Comment ça se déroule">
                <ol className="space-y-5">
                  {product.steps.map((step, i) => (
                    <li key={step.title} className="flex gap-4">
                      <span
                        aria-hidden="true"
                        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-night font-serif text-lg text-ivory"
                      >
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-sans text-base font-semibold">
                          <span className="sr-only">Étape {i + 1} : </span>
                          {step.title}
                        </h3>
                        <p className="mt-1 text-taupe-deep">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Block>
            )}
            <Block title="Format de livraison">
              <List items={product.formats} />
              {!isService && <p className="mt-4 text-sm text-taupe-deep">Compatibilité : {product.compatibility}</p>}
              {isService && <p className="mt-4 text-sm text-taupe-deep">{commerce.serviceDelivery}</p>}
            </Block>
            {isService && (
              <Block title="Délai">
                <p>
                  {product.leadTime}. {commerce.leadTimeStart}
                </p>
              </Block>
            )}
            <Block title="Personnalisation">
              <p>{product.customization}</p>
              {isService && (
                <p className="mt-3">
                  {product.revisions === 1
                    ? "Une série de corrections est incluse : vos retours sont regroupés en une fois, puis intégrés."
                    : `${product.revisions} séries de corrections sont incluses.`}
                </p>
              )}
            </Block>
            {isService && (
              <>
                <Block title="Ce que vous fournissez">
                  <List items={product.requirements} />
                </Block>
                <Block title="Non compris">
                  <List items={product.notIncluded} icon="minus" />
                </Block>
                <Block title="Suppléments possibles">
                  <List items={product.extras} icon="minus" />
                  <p className="mt-4 text-sm text-taupe-deep">
                    Sur devis, uniquement à votre demande et après votre accord écrit.
                  </p>
                </Block>
              </>
            )}
            <Block title="Conditions">
              {isService ? (
                <p>
                  Prestation personnalisée soumise aux{" "}
                  <Link href="/cgv" className="underline underline-offset-4">
                    conditions générales de vente
                  </Link>
                  . Droits d&apos;utilisation des créations : voir les{" "}
                  <Link href="/licences" className="underline underline-offset-4">
                    licences d&apos;utilisation
                  </Link>
                  .
                </p>
              ) : (
                <>
                  <p>{product.license}</p>
                  <p className="mt-3 text-sm text-taupe-deep">
                    Détail des droits :{" "}
                    <Link href="/licences" className="underline underline-offset-4">
                      licences d&apos;utilisation
                    </Link>
                    . Droit de rétractation et livraison numérique :{" "}
                    <Link href="/cgv#produits-numeriques" className="underline underline-offset-4">
                      conditions générales de vente
                    </Link>
                    .
                  </p>
                </>
              )}
            </Block>
            {product.faq.length > 0 && (
              <Block title="Questions sur cette offre">
                <FaqList items={product.faq} />
                <p className="mt-4 text-sm text-taupe-deep">
                  Une autre question ?{" "}
                  <Link href={`/contact?type=question&produit=${product.slug}`} className="underline underline-offset-4">
                    Posez-la au studio
                  </Link>
                  .
                </p>
              </Block>
            )}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-beige-soft py-16 md:py-24" aria-labelledby="related-title">
          <div className="container-page">
            <h2 id="related-title" className="mb-10 text-4xl">
              Dans le même esprit
            </h2>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <JsonLd data={structuredData(product)} />
    </>
  );
}
