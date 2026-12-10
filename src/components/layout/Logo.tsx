import Link from "next/link";
import { site } from "@/config/site";

/** Logotype typographique. Pour utiliser un fichier logo, remplacez le contenu du lien par <Image />. */
export function Logo({ light = false, onClick }: { light?: boolean; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={`group inline-flex flex-col leading-none ${light ? "text-ivory" : "text-night"}`}
      aria-label={`${site.name}, retour à l'accueil`}
    >
      <span className="font-serif whitespace-nowrap text-[1.2rem] font-medium tracking-[0.16em] sm:text-[1.35rem] md:text-[1.5rem] md:tracking-[0.18em]">MAISON AVENUE</span>
      <span className={`mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.32em] ${light ? "text-beige" : "text-taupe-deep"}`}>
        Studio créatif
      </span>
    </Link>
  );
}
