import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-ivory py-24 md:py-36">
      <div className="container-page max-w-2xl text-center">
        <p className="eyebrow">Erreur 404</p>
        <h1 className="mt-5 text-5xl md:text-6xl">Cette page n&apos;existe pas.</h1>
        <p className="mt-5 text-taupe-deep">Le lien est peut-être incorrect, ou la page a été déplacée.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonClasses("primary")}>
            Retour à l&apos;accueil
          </Link>
          <Link href="/boutique" className={buttonClasses("secondary")}>
            Voir la boutique
          </Link>
        </div>
      </div>
    </section>
  );
}
