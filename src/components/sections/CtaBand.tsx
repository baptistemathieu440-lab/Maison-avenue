import { ButtonLink } from "@/components/ui/Button";

export function CtaBand({
  title = "Un projet, une question ?",
  text = "Décrivez votre besoin en quelques lignes : le studio vous répond avec une proposition claire.",
  primary = { label: "Nous écrire", href: "/contact" },
  secondary = { label: "Voir la boutique", href: "/boutique" },
}: {
  title?: string;
  text?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <section className="bg-night text-ivory" aria-labelledby="cta-title">
      <div className="container-page flex flex-col items-start gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-20">
        <div className="max-w-xl">
          <h2 id="cta-title" className="text-4xl leading-tight md:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-beige">{text}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href={primary.href} variant="light">
            {primary.label}
          </ButtonLink>
          {secondary && (
            <ButtonLink href={secondary.href} variant="secondary" className="!border-ivory/30 !text-ivory hover:!bg-ivory hover:!text-night">
              {secondary.label}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
