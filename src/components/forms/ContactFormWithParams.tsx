"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm, type ProductOption } from "./ContactForm";

/**
 * Préremplit le formulaire depuis l'URL :
 *  - /contact?type=commande&produit=cv-signature
 *  - /contact?type=devis&selection=cv-signature,pack-carriere (depuis « Ma sélection »)
 */
export function ContactFormWithParams({ products }: { products: ProductOption[] }) {
  const params = useSearchParams();
  const selected = (params.get("selection") ?? "")
    .split(",")
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is ProductOption => Boolean(p));

  const defaults = {
    requestType: params.get("type") ?? undefined,
    product: params.get("produit") ?? (selected.length === 1 ? selected[0].slug : undefined),
    subject: params.get("sujet") ?? undefined,
    message: selected.length
      ? `Bonjour,\n\nJe suis intéressé(e) par ${selected.length > 1 ? "les offres suivantes" : "l'offre suivante"} :\n${selected
          .map((p) => `- ${p.name}`)
          .join("\n")}\n\nMon besoin : `
      : undefined,
  };
  // La clé force la réinitialisation si les paramètres changent.
  return <ContactForm key={params.toString()} defaults={defaults} products={products} />;
}
