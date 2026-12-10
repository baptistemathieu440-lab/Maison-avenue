"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useSelection } from "@/lib/selection";

/** Lien vers « Ma sélection » dans l'en-tête, avec le nombre d'offres mises de côté. */
export function SelectionLink({ className = "", onNavigate }: { className?: string; onNavigate?: () => void }) {
  const count = useSelection().length;
  return (
    <Link
      href="/ma-selection"
      onClick={onNavigate}
      aria-label={count ? `Ma sélection : ${count} ${count > 1 ? "offres" : "offre"}` : "Ma sélection (vide)"}
      className={`relative inline-flex size-11 items-center justify-center rounded-full text-night transition-colors hover:bg-beige-soft ${className}`}
    >
      <Heart size={20} strokeWidth={1.6} aria-hidden="true" />
      {count > 0 && (
        <span
          aria-hidden="true"
          className="absolute right-0.5 top-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-night px-1 text-[11px] font-semibold leading-5 text-ivory"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
