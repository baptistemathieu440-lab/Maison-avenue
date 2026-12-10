import { Plus } from "lucide-react";
import type { FaqItem } from "@/content/faq";

/** FAQ accessible sans JavaScript (éléments natifs <details>). */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="group py-1">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left font-serif text-xl text-night md:text-2xl [&::-webkit-details-marker]:hidden">
            {item.question}
            <Plus
              size={20}
              strokeWidth={1.5}
              aria-hidden="true"
              className="shrink-0 text-taupe transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-3xl pb-6 pr-10 leading-relaxed text-taupe-deep">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
