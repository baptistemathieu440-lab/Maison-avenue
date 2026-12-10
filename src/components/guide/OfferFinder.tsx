"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { getProduct, type Product } from "@/content/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { buttonClasses } from "@/components/ui/Button";

type Audience = "pro" | "perso";
type Preference = "sur-mesure" | "modele" | "indifferent";

type Need = {
  id: string;
  label: string;
  hint: string;
  /** Prestation réalisée par le studio. */
  custom: string | null;
  /** Produit numérique à compléter soi-même. */
  diy: string | null;
};

const needs: Record<Audience, Need[]> = {
  pro: [
    { id: "image", label: "Présenter mon activité et mes tarifs", hint: "Présentation, plaquette, grille tarifaire", custom: "pack-identite-pro", diy: null },
    { id: "reseaux", label: "Publier sur les réseaux sociaux", hint: "Publications et stories à votre image", custom: "pack-reseaux-sociaux", diy: null },
    { id: "menu", label: "Créer ou refaire le menu de mon restaurant", hint: "Carte imprimable et version en ligne", custom: "pack-menu-restaurant", diy: null },
    { id: "lancer", label: "Lancer ou structurer mon activité", hint: "Business plan, premiers outils de suivi", custom: "pack-identite-pro", diy: "pack-lancement-activite" },
    { id: "ventes", label: "Suivre mes ventes et mon chiffre d'affaires", hint: "Tableau de bord simple", custom: null, diy: "suivi-des-ventes" },
  ],
  perso: [
    { id: "cv", label: "Avoir un CV qui se démarque", hint: "Mise en page claire et professionnelle", custom: "cv-signature", diy: null },
    { id: "candidatures", label: "Postuler à plusieurs offres", hint: "CV, lettre de motivation et suivi", custom: "pack-carriere", diy: null },
    { id: "budget", label: "Mieux gérer mon budget", hint: "Dépenses, épargne, objectifs", custom: null, diy: "planificateur-budget" },
    { id: "organisation", label: "Organiser mes semaines", hint: "Agenda, habitudes, objectifs", custom: null, diy: "agenda-personnel" },
  ],
};

const preferences: { value: Preference; label: string; hint: string }[] = [
  { value: "sur-mesure", label: "Que le studio le crée pour moi", hint: "Prestation sur mesure, à partir de vos informations" },
  { value: "modele", label: "Le faire moi-même avec un modèle", hint: "Fichier à télécharger, petit prix, à votre rythme" },
  { value: "indifferent", label: "Je ne sais pas encore", hint: "Montrez-moi la meilleure option" },
];

function recommend(need: Need, pref: Preference): { main: Product; alt?: Product; note?: string } | null {
  const custom = need.custom ? getProduct(need.custom) : undefined;
  const diy = need.diy ? getProduct(need.diy) : undefined;
  if (pref === "modele") {
    if (diy) return { main: diy, alt: custom };
    if (custom)
      return {
        main: custom,
        note: "Il n'existe pas encore de modèle à télécharger pour ce besoin : voici la prestation la plus adaptée.",
      };
  }
  if (pref === "sur-mesure") {
    if (custom) return { main: custom, alt: diy };
    if (diy)
      return {
        main: diy,
        note: "Ce besoin est couvert par un modèle à télécharger. Pour une version personnalisée à vos couleurs, demandez un devis au studio.",
      };
  }
  const main = custom ?? diy;
  if (!main) return null;
  return { main, alt: custom && diy ? diy : undefined };
}

function Choice({ label, hint, onClick }: { label: string; hint: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full flex-col items-start border border-line bg-white p-5 text-left text-night transition-colors hover:border-night/50"
    >
      <span className="font-serif text-xl leading-snug">{label}</span>
      <span className="mt-1 text-sm text-taupe-deep">{hint}</span>
    </button>
  );
}

/** Guide en 3 questions qui oriente vers l'offre la plus adaptée. */
export function OfferFinder() {
  const [audience, setAudience] = useState<Audience | null>(null);
  const [needId, setNeedId] = useState<string | null>(null);
  const [pref, setPref] = useState<Preference | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const step = !audience ? 1 : !needId ? 2 : !pref ? 3 : 4;
  const need = audience && needId ? needs[audience].find((n) => n.id === needId) : undefined;
  const result = need && pref ? recommend(need, pref) : null;

  // Après chaque réponse, le focus passe à la nouvelle question (lecteurs d'écran, clavier).
  const focusHeading = () => requestAnimationFrame(() => headingRef.current?.focus());
  const back = () => {
    if (pref) setPref(null);
    else if (needId) setNeedId(null);
    else setAudience(null);
    focusHeading();
  };
  const restart = () => {
    setAudience(null);
    setNeedId(null);
    setPref(null);
    focusHeading();
  };

  const question = (title: string) => (
    <h2 ref={headingRef} tabIndex={-1} className="text-4xl focus:outline-none">
      {title}
    </h2>
  );

  return (
    <div className="mx-auto max-w-4xl">
      {step <= 3 && (
        <div className="mb-8">
          <p className="text-sm font-semibold text-taupe-deep">Question {step} sur 3</p>
          <div className="mt-3 h-1 bg-line" aria-hidden="true">
            <div className="h-1 bg-night transition-all duration-500" style={{ width: `${(step / 3) * 100}%` }} />
          </div>
        </div>
      )}

      {step === 1 && (
        <div>
          {question("C'est pour qui ?")}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Choice
              label="Pour mon entreprise ou mon activité"
              hint="Indépendant, commerce, restaurant, projet de création"
              onClick={() => {
                setAudience("pro");
                focusHeading();
              }}
            />
            <Choice
              label="Pour moi, à titre personnel"
              hint="Candidatures, études, budget, organisation"
              onClick={() => {
                setAudience("perso");
                focusHeading();
              }}
            />
          </div>
        </div>
      )}

      {step === 2 && audience && (
        <div>
          {question("De quoi avez-vous besoin ?")}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {needs[audience].map((n) => (
              <Choice
                key={n.id}
                label={n.label}
                hint={n.hint}
                onClick={() => {
                  setNeedId(n.id);
                  focusHeading();
                }}
              />
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          {question("Comment préférez-vous avancer ?")}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {preferences.map((p) => (
              <Choice
                key={p.value}
                label={p.label}
                hint={p.hint}
                onClick={() => {
                  setPref(p.value);
                  focusHeading();
                }}
              />
            ))}
          </div>
        </div>
      )}

      {step === 4 && need && (
        <div>
          <p className="eyebrow">Notre recommandation</p>
          <h2 ref={headingRef} tabIndex={-1} className="mt-4 text-4xl focus:outline-none md:text-5xl">
            {result ? result.main.name : "Parlons-en directement."}
          </h2>
          <p className="mt-3 text-taupe-deep">
            Votre besoin : {need.label.charAt(0).toLowerCase() + need.label.slice(1)}.
          </p>
          {result?.note && <p className="mt-3 max-w-2xl text-taupe-deep">{result.note}</p>}
          {result && (
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              <li>
                <ProductCard product={result.main} />
              </li>
              {result.alt && (
                <li className="flex flex-col">
                  <p className="mb-3 text-sm font-semibold text-taupe-deep">
                    {result.alt.kind === "service" ? "Ou, si vous préférez du sur mesure :" : "Ou, pour un petit budget :"}
                  </p>
                  <ProductCard product={result.alt} />
                </li>
              )}
            </ul>
          )}
          <div className="mt-10 flex flex-col gap-3 border-t border-line pt-8 sm:flex-row sm:flex-wrap">
            <Link
              href={result ? `/contact?type=question&produit=${result.main.slug}` : "/contact?type=question"}
              className={buttonClasses("primary")}
            >
              Poser une question au studio
            </Link>
            <Link href="/boutique" className={buttonClasses("secondary")}>
              Voir toutes les offres
            </Link>
          </div>
        </div>
      )}

      {step > 1 && (
        <div className="mt-8 flex flex-wrap gap-6 text-sm">
          <button
            type="button"
            onClick={back}
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-night underline-offset-4 hover:underline"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Question précédente
          </button>
          <button
            type="button"
            onClick={restart}
            className="inline-flex min-h-11 items-center gap-2 text-taupe-deep underline-offset-4 hover:underline"
          >
            <RotateCcw size={15} aria-hidden="true" />
            Recommencer
          </button>
        </div>
      )}
    </div>
  );
}
