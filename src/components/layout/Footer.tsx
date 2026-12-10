import Link from "next/link";
import { footerNav } from "@/config/navigation";
import { site } from "@/config/site";
import { analyticsEnabled } from "@/config/analytics";
import { Logo } from "./Logo";
import { ManageConsentButton } from "@/components/consent/ManageConsentButton";

function Column({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="mb-4 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-beige/80">{title}</h2>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-ivory/85 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-night text-ivory">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-xs font-serif text-2xl leading-snug text-ivory">{site.tagline}</p>
          <p className="mt-3 text-xs uppercase tracking-[0.22em] text-beige/80">{site.positioning}</p>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-8">
          <Column title="Offres" links={footerNav.offres} />
          <Column title="Studio" links={footerNav.studio} />
          <Column title="Informations" links={footerNav.legal} />
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-page flex flex-col gap-4 py-6 text-xs text-beige/80 md:flex-row md:items-center md:justify-between">
          <p>© {site.name}. Tous droits réservés.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {site.publicEmail && (
              <a href={`mailto:${site.publicEmail}`} className="hover:text-white">
                {site.publicEmail}
              </a>
            )}
            {site.socials.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {s.label}
              </a>
            ))}
            {analyticsEnabled && <ManageConsentButton />}
            <Link href="/contact" className="hover:text-white">
              Nous écrire
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
