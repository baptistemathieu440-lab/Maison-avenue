import type { ReactNode } from "react";

export function Badge({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" | "outline" }) {
  const styles = {
    light: "bg-ivory/90 text-night",
    dark: "bg-night text-ivory",
    outline: "border border-taupe/50 text-taupe-deep",
  }[tone];
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] ${styles}`}>
      {children}
    </span>
  );
}

/** Mention obligatoire sur toute réalisation fictive. */
export function DemoBadge() {
  return <Badge>Concept de démonstration</Badge>;
}
