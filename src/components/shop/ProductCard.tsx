import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categoryLabels, formatPrice, purchaseState, type Product } from "@/content/products";
import { Visual } from "@/components/ui/Visual";
import { Badge, DemoBadge } from "@/components/ui/Badge";
import { FavoriteButton } from "@/components/selection/FavoriteButton";

export function ProductCard({ product, headingLevel = "h3" }: { product: Product; headingLevel?: "h2" | "h3" }) {
  const state = purchaseState(product);
  const Heading = headingLevel;
  const primaryCategory = product.categories[0];
  return (
    <article className="group relative flex h-full flex-col bg-white transition-shadow duration-500 hover:shadow-[0_24px_50px_-30px_rgba(29,45,64,0.35)]">
      <div className="relative overflow-hidden">
        <Visual
          mockup={product.visual.mockup}
          image={product.visual.image}
          alt={product.visual.alt}
          className="transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.02]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {!product.visual.image && <DemoBadge />}
          {state.type === "coming-soon" && <Badge tone="dark">En préparation</Badge>}
        </div>
        <FavoriteButton slug={product.slug} name={product.name} className="!absolute right-3 top-3" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow mb-2">{categoryLabels[primaryCategory]}</p>
        <Heading className="font-serif text-2xl leading-tight text-night">
          <Link href={`/boutique/${product.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {product.name}
          </Link>
        </Heading>
        <p className="mt-2 text-sm leading-relaxed text-taupe-deep">{product.tagline}</p>
        {product.idealFor.length > 0 && (
          <p className="mt-3 flex-1 text-xs leading-relaxed text-slate">
            <span className="font-semibold">Idéal pour :</span> {product.idealFor[0]}
          </p>
        )}
        {product.idealFor.length === 0 && <span className="flex-1" />}
        <div className="mt-6 flex items-end justify-between border-t border-line pt-4">
          <p className="text-night">
            <span className="sr-only">Prix : </span>
            <span className="font-serif text-2xl">{formatPrice(product.price)}</span>
            {product.kind === "service" && <span className="ml-2 text-xs text-taupe-deep">prix de lancement</span>}
            {product.kind === "service" && (
              <span className="block text-xs text-taupe-deep">Délai indicatif : {product.leadTime}</span>
            )}
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-night">
            {state.type === "order" ? "Découvrir" : state.type === "buy" ? "Voir le produit" : "En savoir plus"}
            <ArrowUpRight size={14} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
      {/* Indicateur de focus sur toute la carte */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 ring-slate ring-offset-2 group-has-[a:focus-visible]:ring-2" />
    </article>
  );
}
