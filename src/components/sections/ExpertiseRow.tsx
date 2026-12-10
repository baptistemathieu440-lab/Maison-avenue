import Link from "next/link";
import { Check } from "lucide-react";
import type { MockupKind } from "@/components/mockups/types";
import { Visual } from "@/components/ui/Visual";
import { DemoBadge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";

export type Expertise = {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  benefits: string[];
  mockup: MockupKind;
  alt: string;
  price?: string;
  cta: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export function ExpertiseRow({ item, reverse = false }: { item: Expertise; reverse?: boolean }) {
  return (
    <article id={item.id} className="grid scroll-mt-28 items-center gap-10 py-12 md:py-16 lg:grid-cols-12 lg:gap-16">
      <div className={`relative lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
        <Visual mockup={item.mockup} alt={item.alt} sizes="(min-width: 1024px) 50vw, 100vw" />
        <div className="absolute left-3 top-3">
          <DemoBadge />
        </div>
      </div>
      <div className="lg:col-span-6">
        <p className="eyebrow">{item.eyebrow}</p>
        <h3 className="mt-4 text-4xl leading-tight md:text-[2.75rem]">{item.title}</h3>
        <p className="mt-5 leading-relaxed text-taupe-deep">{item.text}</p>
        <ul className="mt-6 space-y-3">
          {item.benefits.map((b) => (
            <li key={b} className="flex gap-3 text-night">
              <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-slate" />
              {b}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link href={item.cta.href} className={buttonClasses("primary")}>
            {item.cta.label}
          </Link>
          {item.secondary && (
            <Link href={item.secondary.href} className={buttonClasses("ghost")}>
              {item.secondary.label}
            </Link>
          )}
          {item.price && <p className="font-serif text-2xl sm:ml-auto">{item.price}</p>}
        </div>
      </div>
    </article>
  );
}
