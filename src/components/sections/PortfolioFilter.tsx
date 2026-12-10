"use client";

import { useState, type ReactNode } from "react";

export function PortfolioFilter({
  categories,
  items,
}: {
  categories: string[];
  items: { slug: string; category: string; node: ReactNode }[];
}) {
  const [active, setActive] = useState<string>("Tout");
  const visible = active === "Tout" ? items : items.filter((i) => i.category === active);
  return (
    <div>
      <div role="group" aria-label="Filtrer les réalisations" className="-mx-1 mb-10 flex gap-2 overflow-x-auto px-1 pb-1">
        {["Tout", ...categories].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={`min-h-10 shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              active === c ? "bg-night text-ivory" : "border border-line bg-white text-night hover:border-night/40"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {visible.map((i) => (
          <li key={i.slug}>{i.node}</li>
        ))}
      </ul>
    </div>
  );
}
