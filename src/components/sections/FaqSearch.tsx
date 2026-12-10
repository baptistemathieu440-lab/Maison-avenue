"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, X } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { matchesQuery } from "@/lib/text";
import { FaqList } from "./FaqList";

/** FAQ avec champ de recherche (sans JavaScript, la liste complète reste affichée). */
export function FaqSearch({ items }: { items: FaqItem[] }) {
  const [query, setQuery] = useState("");
  const visible = items.filter((i) => matchesQuery(`${i.question} ${i.answer}`, query));

  return (
    <div>
      <div role="search" className="relative mb-6">
        <label htmlFor="faq-search" className="sr-only">
          Rechercher dans la FAQ
        </label>
        <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-taupe-deep" />
        <input
          id="faq-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher : délai, paiement, remboursement, format…"
          autoComplete="off"
          className="min-h-12 w-full rounded-full border border-line bg-ivory py-3 pl-11 pr-12 text-base text-night placeholder:text-taupe-deep/80 focus:border-night focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Effacer la recherche"
            className="absolute right-2 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-taupe-deep hover:bg-beige-soft"
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>
      <p className="mb-4 text-sm text-taupe-deep" aria-live="polite">
        {query ? `${visible.length} ${visible.length > 1 ? "réponses" : "réponse"}` : `${items.length} questions`}
      </p>
      {visible.length ? (
        <FaqList items={visible} />
      ) : (
        <div className="bg-ivory p-8 text-center">
          <p className="font-serif text-2xl">Aucune réponse ne correspond à « {query} ».</p>
          <p className="mt-2 text-sm text-taupe-deep">
            <Link href="/contact?type=question" className="underline underline-offset-4">
              Posez votre question au studio
            </Link>{" "}
            : il vous répond directement.
          </p>
        </div>
      )}
    </div>
  );
}
