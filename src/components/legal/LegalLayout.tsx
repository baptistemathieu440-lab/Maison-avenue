import type { ReactNode } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { legal } from "@/content/legal";
import { LegalField } from "./LegalField";

/**
 * Gabarit des pages légales. L'encadré d'avertissement reste affiché tant que
 * la date de mise à jour n'est pas renseignée dans src/content/legal.ts
 * (c'est-à-dire tant que les textes n'ont pas été relus et validés).
 */
export function LegalLayout({
  title,
  href,
  intro,
  children,
}: {
  title: string;
  href: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero crumbs={[{ label: title, href }]} eyebrow="Informations légales" title={title} intro={intro} />
      <section className="bg-ivory pb-24">
        <div className="container-page">
          {!legal.lastUpdated && (
            <div role="note" className="mb-10 max-w-3xl border-l-2 border-[#b7791f] bg-[#fff8e6] px-5 py-4 text-sm leading-relaxed text-[#5c3d00]">
              <strong>Document en cours de finalisation.</strong> Ce texte a été préparé sur la base du droit français
              et doit être complété puis validé avant la mise en vente. Les éléments surlignés en jaune restent à
              renseigner.
            </div>
          )}
          <div className="prose-ma max-w-3xl">
            {children}
            <p className="mt-12 text-sm text-taupe-deep">
              Dernière mise à jour : <LegalField value={legal.lastUpdated} label="date" />
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
