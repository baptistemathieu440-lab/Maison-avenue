"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ExternalLink } from "lucide-react";
import { platformLabels, type PurchaseState } from "@/content/products";
import { buttonClasses } from "@/components/ui/Button";
import { track } from "@/lib/analytics";

/**
 * Boutons d'action d'une fiche produit. Le comportement dépend de l'état réel :
 *  - prestation → formulaire de commande prérempli
 *  - produit numérique configuré → plateforme de vente (lien réel)
 *  - produit non disponible → demande d'information, jamais de faux achat
 */
export function PurchaseActions({ slug, name, state }: { slug: string; name: string; state: PurchaseState }) {
  useEffect(() => {
    track({ name: "product_view", props: { product: slug } });
  }, [slug]);

  if (state.type === "order") {
    return (
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href={`/contact?type=commande&produit=${slug}`}
          onClick={() => track({ name: "order_click", props: { product: slug } })}
          className={buttonClasses("primary", "flex-1")}
        >
          Commander cette prestation
        </Link>
        <Link href={`/contact?type=devis&produit=${slug}`} className={buttonClasses("secondary", "flex-1")}>
          Demander un devis
        </Link>
      </div>
    );
  }

  if (state.type === "buy") {
    const platform = platformLabels[state.platform];
    return (
      <div>
        <a
          href={state.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track({ name: "marketplace_click", props: { product: slug, platform: state.platform } })}
          className={buttonClasses("primary", "w-full")}
        >
          Acheter sur {platform}
          <ExternalLink size={16} aria-hidden="true" />
          <span className="sr-only">(s&apos;ouvre dans un nouvel onglet)</span>
        </a>
        <p className="mt-3 text-xs leading-relaxed text-taupe-deep">
          Paiement sécurisé et livraison du fichier assurés par {platform}. Vous serez redirigé vers sa page « {name} ».
        </p>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-3 rounded-sm bg-beige-soft px-4 py-3 text-sm leading-relaxed text-night">
        Ce produit est en cours de finalisation et n&apos;est pas encore en vente.
      </p>
      <Link
        href={`/contact?type=information&produit=${slug}`}
        onClick={() => track({ name: "notify_click", props: { product: slug } })}
        className={buttonClasses("primary", "w-full")}
      >
        Être prévenu de sa sortie
      </Link>
    </div>
  );
}
