"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { mainNav } from "@/config/navigation";
import { Logo } from "./Logo";
import { buttonClasses } from "@/components/ui/Button";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Bloque le défilement de la page quand le menu mobile est ouvert.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Fermeture au clavier (Échap).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const close = () => setOpen(false);

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ivory/95 backdrop-blur supports-[backdrop-filter]:bg-ivory/85">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6 md:h-20">
        <Logo onClick={close} />

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative py-2 text-[0.82rem] font-medium tracking-wide transition-colors hover:text-night ${
                    isActive(item.href) ? "text-night" : "text-taupe-deep"
                  } after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-night after:transition-transform after:duration-300 ${
                    isActive(item.href) ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden min-h-11 items-center rounded-full bg-night px-5 py-2.5 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-night-soft sm:inline-flex"
          >
            Demander un devis
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-night hover:bg-beige lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </div>
    </header>

      {/* Menu mobile plein écran (hors du <header> : son flou d'arrière-plan
          créerait un contexte qui empêche le positionnement plein écran). */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-ivory md:top-20 lg:hidden"
      >
        <nav aria-label="Navigation mobile" className="container-page flex min-h-full flex-col pb-10 pt-6">
          <ul className="divide-y divide-line">
            {[{ label: "Accueil", href: "/" }, ...mainNav, { label: "FAQ", href: "/faq" }].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="flex items-center justify-between py-4 font-serif text-[1.9rem] leading-tight text-night"
                >
                  {item.label}
                  <span aria-hidden="true" className="text-base text-taupe">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-10">
            <Link href="/contact" onClick={close} className={buttonClasses("primary", "w-full")}>
              Demander un devis
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
