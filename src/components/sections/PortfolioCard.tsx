import Link from "next/link";
import type { PortfolioItem } from "@/content/portfolio";
import { getProduct } from "@/content/products";
import { Visual } from "@/components/ui/Visual";
import { DemoBadge } from "@/components/ui/Badge";

export function PortfolioCard({ item, headingLevel = "h3" }: { item: PortfolioItem; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const related = item.relatedProduct ? getProduct(item.relatedProduct) : undefined;
  return (
    <article className="group">
      <div className="relative overflow-hidden">
        <Visual
          mockup={item.mockup}
          image={item.image}
          alt={item.alt}
          className="transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.02]"
        />
        {item.demo && (
          <div className="absolute left-3 top-3">
            <DemoBadge />
          </div>
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <Heading className="text-2xl text-night">{item.title}</Heading>
        <span className="eyebrow shrink-0">{item.category}</span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-taupe-deep">{item.summary}</p>
      {item.client && !item.demo && <p className="mt-2 text-xs text-taupe-deep">Client : {item.client}</p>}
      {related && (
        <Link
          href={`/boutique/${related.slug}`}
          className="mt-3 inline-block text-sm font-semibold text-night underline decoration-taupe underline-offset-4 hover:decoration-night"
        >
          Prestation associée : {related.name}
        </Link>
      )}
    </article>
  );
}
