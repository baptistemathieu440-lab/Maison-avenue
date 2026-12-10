"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, type ReactNode } from "react";
import type { Category } from "@/content/products";

export type CatalogItem = {
  slug: string;
  categories: Category[];
  kind: "service" | "digital";
  price: number;
  node: ReactNode;
};

const filters: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "Tout" },
  { value: "business", label: "Business" },
  { value: "personal", label: "Personal" },
  { value: "digital", label: "Digital Products" },
  { value: "bundles", label: "Bundles" },
];

const kinds = [
  { value: "all", label: "Tous les types" },
  { value: "service", label: "Prestations sur mesure" },
  { value: "digital", label: "Produits numériques" },
] as const;

const sorts = [
  { value: "default", label: "Sélection du studio" },
  { value: "price-asc", label: "Prix croissant" },
  { value: "price-desc", label: "Prix décroissant" },
] as const;

/**
 * Filtres de la boutique. L'état est conservé dans l'URL
 * (ex. /boutique?categorie=personal) pour pouvoir partager un lien filtré.
 */
export function CatalogFilter({ items }: { items: CatalogItem[] }) {
  const router = useRouter();
  const params = useSearchParams();

  const category = (params.get("categorie") as Category | null) ?? "all";
  const kind = params.get("type") ?? "all";
  const sort = params.get("tri") ?? "default";

  const update = (key: string, value: string, defaultValue: string) => {
    const next = new URLSearchParams(params.toString());
    if (value === defaultValue) next.delete(key);
    else next.set(key, value);
    const qs = next.toString();
    router.replace(qs ? `/boutique?${qs}` : "/boutique", { scroll: false });
  };

  const visible = useMemo(() => {
    let list = items.filter(
      (i) => (category === "all" || i.categories.includes(category)) && (kind === "all" || i.kind === kind),
    );
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [items, category, kind, sort]);

  return (
    <div>
      <div className="mb-10 flex flex-col gap-5 border-y border-line py-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filtrer par catégorie" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {filters.map((f) => {
            const active = category === f.value;
            return (
              <button
                key={f.value}
                type="button"
                aria-pressed={active}
                onClick={() => update("categorie", f.value, "all")}
                className={`min-h-10 shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active ? "bg-night text-ivory" : "border border-line bg-white text-night hover:border-night/40"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:flex">
          <label className="flex flex-col text-xs text-taupe-deep">
            <span className="sr-only">Type d&apos;offre</span>
            <select
              value={kind}
              onChange={(e) => update("type", e.target.value, "all")}
              className="min-h-10 rounded-full border border-line bg-white px-4 py-2 text-sm text-night"
            >
              {kinds.map((k) => (
                <option key={k.value} value={k.value}>
                  {k.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col text-xs text-taupe-deep">
            <span className="sr-only">Trier</span>
            <select
              value={sort}
              onChange={(e) => update("tri", e.target.value, "default")}
              className="min-h-10 rounded-full border border-line bg-white px-4 py-2 text-sm text-night"
            >
              {sorts.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p className="mb-6 text-sm text-taupe-deep" aria-live="polite">
        {visible.length} {visible.length > 1 ? "offres" : "offre"}
      </p>

      {visible.length ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((i) => (
            <li key={i.slug}>{i.node}</li>
          ))}
        </ul>
      ) : (
        <div className="bg-white p-10 text-center">
          <p className="font-serif text-2xl">Aucune offre ne correspond à ces filtres.</p>
          <button
            type="button"
            onClick={() => router.replace("/boutique", { scroll: false })}
            className="mt-4 text-sm font-semibold underline underline-offset-4"
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}
    </div>
  );
}
