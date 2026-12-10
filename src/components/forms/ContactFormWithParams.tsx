"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm, type ProductOption } from "./ContactForm";

/** Préremplit le formulaire depuis l'URL : /contact?type=commande&produit=cv-signature */
export function ContactFormWithParams({ products }: { products: ProductOption[] }) {
  const params = useSearchParams();
  const defaults = {
    requestType: params.get("type") ?? undefined,
    product: params.get("produit") ?? undefined,
    subject: params.get("sujet") ?? undefined,
  };
  // La clé force la réinitialisation si les paramètres changent.
  return <ContactForm key={params.toString()} defaults={defaults} products={products} />;
}
