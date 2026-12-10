"use client";

import { Heart } from "lucide-react";
import { toggleSelection, useSelection } from "@/lib/selection";

/** Bouton « Ajouter à ma sélection » (cœur). */
export function FavoriteButton({
  slug,
  name,
  variant = "icon",
  className = "",
}: {
  slug: string;
  name: string;
  variant?: "icon" | "full";
  className?: string;
}) {
  const selected = useSelection().includes(slug);
  const label = selected ? `Retirer ${name} de ma sélection` : `Ajouter ${name} à ma sélection`;

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={() => toggleSelection(slug)}
        aria-pressed={selected}
        className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
          selected ? "border-night bg-night text-ivory" : "border-line bg-white text-night hover:border-night/40"
        } ${className}`}
      >
        <Heart size={16} aria-hidden="true" fill={selected ? "currentColor" : "none"} />
        {selected ? "Dans ma sélection" : "Ajouter à ma sélection"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggleSelection(slug)}
      aria-pressed={selected}
      aria-label={label}
      title={label}
      className={`relative z-10 inline-flex size-10 items-center justify-center rounded-full bg-white/90 text-night shadow-sm backdrop-blur transition-colors hover:bg-white ${className}`}
    >
      <Heart size={18} aria-hidden="true" fill={selected ? "currentColor" : "none"} className={selected ? "text-error" : ""} />
    </button>
  );
}
