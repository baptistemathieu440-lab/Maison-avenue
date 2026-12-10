import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  tone = "ivory",
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: Crumb[];
  tone?: "ivory" | "beige" | "night";
  children?: ReactNode;
}) {
  const dark = tone === "night";
  const bg = { ivory: "bg-ivory", beige: "bg-beige-soft", night: "bg-night text-ivory" }[tone];
  return (
    <section className={`${bg} pb-14 pt-8 md:pb-20 md:pt-10`}>
      <div className="container-page">
        <div className={dark ? "[&_a]:text-beige [&_span]:!text-ivory [&_nav]:text-beige" : ""}>
          <Breadcrumbs items={crumbs} />
        </div>
        <div className="mt-10 max-w-3xl md:mt-14">
          {eyebrow && <p className={`eyebrow ${dark ? "!text-beige" : ""}`}>{eyebrow}</p>}
          <h1 className={`mt-5 text-5xl leading-[1.04] md:text-7xl ${dark ? "text-ivory" : "text-night"}`}>{title}</h1>
          {intro && (
            <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? "text-beige" : "text-taupe-deep"}`}>{intro}</p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
