"use client";

import Link from "next/link";
import { Heart, Trash2, X } from "lucide-react";
import { formatPrice, products, purchaseState } from "@/content/products";
import { clearSelection, removeFromSelection, useSelection } from "@/lib/selection";
import { buttonClasses } from "@/components/ui/Button";
import { Visual } from "@/components/ui/Visual";

/** Contenu de la page « Ma sélection » (lu depuis le navigateur). */
export function SelectionList() {
  const slugs = useSelection();
  const items = slugs.map((s) => products.find((p) => p.slug === s)).filter((p) => p !== undefined);

  if (!items.length) {
    return (
      <div className="bg-white p-10 text-center md:p-16">
        <Heart size={32} strokeWidth={1.4} aria-hidden="true" className="mx-auto text-taupe" />
        <p className="mt-5 font-serif text-3xl">Votre sélection est vide.</p>
        <p className="mx-auto mt-3 max-w-md text-taupe-deep">
          Cliquez sur le cœur d&apos;une offre pour la mettre de côté. Vous pourrez ensuite comparer vos choix et
          demander un devis pour l&apos;ensemble en une seule fois.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/boutique" className={buttonClasses("primary")}>
            Parcourir la boutique
          </Link>
          <Link href="/trouver-mon-offre" className={buttonClasses("secondary")}>
            Trouver mon offre
          </Link>
        </div>
      </div>
    );
  }

  const total = items.reduce((sum, p) => sum + p.price, 0);
  const services = items.filter((p) => p.kind === "service");
  const query = encodeURIComponent(items.map((p) => p.slug).join(","));

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ul className="space-y-4 lg:col-span-8" aria-label="Offres sélectionnées">
        {items.map((p) => {
          const state = purchaseState(p);
          return (
            <li key={p.slug} className="flex gap-4 bg-white p-4 sm:gap-6">
              <div className="w-24 shrink-0 sm:w-36">
                <Visual mockup={p.visual.mockup} image={p.visual.image} alt="" sizes="144px" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-serif text-2xl leading-tight">
                    <Link href={`/boutique/${p.slug}`} className="hover:underline hover:underline-offset-4">
                      {p.name}
                    </Link>
                  </h2>
                  <button
                    type="button"
                    onClick={() => removeFromSelection(p.slug)}
                    aria-label={`Retirer ${p.name} de ma sélection`}
                    className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-taupe-deep hover:bg-beige-soft hover:text-night"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-1 text-sm text-taupe-deep">{p.tagline}</p>
                <div className="mt-auto flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-3 text-sm">
                  <span className="font-serif text-xl text-night">{formatPrice(p.price)}</span>
                  <span className="text-taupe-deep">
                    {p.kind === "service"
                      ? `Prestation sur mesure · délai indicatif ${p.leadTime}`
                      : state.type === "buy"
                        ? "Produit numérique disponible"
                        : "Produit numérique en préparation"}
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <aside className="h-fit bg-night p-7 text-ivory lg:sticky lg:top-28 lg:col-span-4" aria-label="Récapitulatif">
        <p className="eyebrow !text-beige">Récapitulatif</p>
        <p className="mt-4 text-beige">
          {items.length} {items.length > 1 ? "offres" : "offre"}
        </p>
        <p className="mt-1 font-serif text-5xl">{formatPrice(total)}</p>
        <p className="mt-2 text-xs leading-relaxed text-beige">
          Total indicatif, aux prix de lancement affichés. Le prix définitif vous est confirmé par le studio avant tout
          paiement.
        </p>
        <Link
          href={`/contact?type=devis&selection=${query}`}
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ivory px-6 py-3 text-sm font-semibold text-night transition-colors hover:bg-beige"
        >
          Demander un devis pour ma sélection
        </Link>
        {services.length > 0 && (
          <p className="mt-3 text-xs leading-relaxed text-beige">
            Le formulaire de contact s&apos;ouvre avec votre sélection déjà indiquée. Rien n&apos;est payé à cette étape.
          </p>
        )}
        <button
          type="button"
          onClick={clearSelection}
          className="mt-6 inline-flex items-center gap-2 text-sm text-beige underline-offset-4 hover:text-ivory hover:underline"
        >
          <Trash2 size={15} aria-hidden="true" />
          Vider la sélection
        </button>
      </aside>
    </div>
  );
}
