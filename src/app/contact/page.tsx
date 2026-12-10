import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Suspense } from "react";
import { site } from "@/config/site";
import { commerce } from "@/config/commerce";
import { categoryLabels, products } from "@/content/products";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm, type ProductOption } from "@/components/forms/ContactForm";
import { ContactFormWithParams } from "@/components/forms/ContactFormWithParams";

export const metadata: Metadata = pageMetadata({
  title: "Contact : commande, devis ou question",
  description:
    "Commandez une prestation, demandez un devis ou posez une question au studio Maison Avenue. Réponse par e-mail, sans engagement.",
  path: "/contact",
});

const options: ProductOption[] = products.map((p) => ({
  slug: p.slug,
  name: p.name,
  group: p.kind === "service" ? `Prestations pour les ${categoryLabels[p.categories[0]].toLowerCase()}` : "Produits numériques",
}));

const steps = [
  "Vous décrivez votre besoin avec ce formulaire.",
  "Le studio vous répond avec une confirmation ou un devis : contenu, délai et prix.",
  `Vous validez. ${commerce.paymentTiming}`,
  "La création démarre, puis vous recevez les fichiers aux formats annoncés.",
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        tone="beige"
        crumbs={[{ label: "Contact", href: "/contact" }]}
        eyebrow="Contact"
        title="Parlons de votre projet."
        intro="Commande, devis ou simple question : décrivez votre besoin, le studio vous répond par e-mail. Votre demande n'engage à rien."
      />
      <section className="bg-beige-soft pb-20 md:pb-28" aria-label="Formulaire de contact">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <aside className="order-2 lg:order-1 lg:col-span-4">
            <h2 className="text-3xl">Comment ça se passe</h2>
            <ol className="mt-6 space-y-5">
              {steps.map((s, i) => (
                <li key={s} className="flex gap-4 text-sm leading-relaxed text-night">
                  <span className="font-serif text-2xl leading-none text-taupe" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <div className="mt-10 border-t border-line pt-8 text-sm leading-relaxed text-taupe-deep">
              <p>
                Le studio s&apos;efforce de répondre sous {site.responseTimeBusinessDays} jours ouvrés.
              </p>
              {site.publicEmail && (
                <p className="mt-3">
                  Par e-mail :{" "}
                  <a href={`mailto:${site.publicEmail}`} className="text-night underline underline-offset-4">
                    {site.publicEmail}
                  </a>
                </p>
              )}
              <p className="mt-3">
                Une question sur les délais, les formats ou les remboursements ?{" "}
                <Link href="/faq" className="text-night underline underline-offset-4">
                  Consultez la FAQ
                </Link>
                .
              </p>
            </div>
          </aside>
          <div className="relative order-1 lg:order-2 lg:col-span-8">
            <Suspense fallback={<ContactForm defaults={{}} products={options} />}>
              <ContactFormWithParams products={options} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
