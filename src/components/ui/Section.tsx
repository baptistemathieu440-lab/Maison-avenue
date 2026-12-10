import type { ReactNode } from "react";

type Tone = "ivory" | "beige" | "white" | "night";

const tones: Record<Tone, string> = {
  ivory: "bg-ivory",
  beige: "bg-beige-soft",
  white: "bg-white",
  night: "bg-night text-ivory",
};

export function Section({
  children,
  tone = "ivory",
  className = "",
  id,
  labelledBy,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} py-16 md:py-24 ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  id,
  align = "left",
  as: Heading = "h2",
  dark = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  dark?: boolean;
}) {
  return (
    <div className={`mb-10 max-w-2xl md:mb-14 ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow mb-4 ${dark ? "!text-beige" : ""}`}>{eyebrow}</p>}
      <Heading
        id={id}
        className={`${Heading === "h1" ? "text-5xl md:text-6xl" : "text-4xl md:text-5xl"} leading-[1.05] ${dark ? "text-ivory" : "text-night"}`}
      >
        {title}
      </Heading>
      {intro && (
        <p className={`mt-5 text-base leading-relaxed md:text-lg ${dark ? "text-beige" : "text-taupe-deep"}`}>{intro}</p>
      )}
    </div>
  );
}
