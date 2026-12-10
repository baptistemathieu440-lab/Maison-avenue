"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { navGroups } from "@/config/navigation";
import { Logo } from "./Logo";
import { buttonClasses } from "@/components/ui/Button";
import { SelectionLink } from "@/components/selection/SelectionLink";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Ferme tous les menus à chaque changement de page.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setOpenGroup(null);
  }

  // Bloque le défilement de la page quand le menu mobile est ouvert.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Échap ferme les menus ; un clic en dehors ferme le sous-menu ordinateur.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenGroup(null);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenGroup(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const groupActive = (i: number) => navGroups[i].links.some((l) => isActive(l.href));

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/70 bg-ivory/95 backdrop-blur supports-[backdrop-filter]:bg-ivory/85">
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-6 md:h-20">
          <Logo />

          {/* Menu ordinateur : une entrée par catégorie, avec sous-menu */}
          <nav ref={navRef} aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-2">
              {navGroups.map((group, i) => {
                const open = openGroup === group.label;
                const id = `menu-${i}`;
                return (
                  <li key={group.label} className="relative">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={id}
                      onClick={() => setOpenGroup(open ? null : group.label)}
                      className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-[0.85rem] font-medium tracking-wide transition-colors hover:bg-beige/70 ${
                        groupActive(i) || open ? "text-night" : "text-taupe-deep"
                      } ${open ? "bg-beige/70" : ""}`}
                    >
                      {group.label}
                      <ChevronDown
                        size={15}
                        aria-hidden="true"
                        className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                      />
                    </button>
                    <div
                      id={id}
                      hidden={!open}
                      className="absolute left-1/2 top-full mt-3 w-80 -translate-x-1/2 border border-line bg-white p-2 shadow-[0_24px_50px_-30px_rgba(29,45,64,0.45)]"
                    >
                      <ul>
                        {group.links.map((l) => (
                          <li key={l.href}>
                            <Link
                              href={l.href}
                              aria-current={isActive(l.href) ? "page" : undefined}
                              className="block px-4 py-3 transition-colors hover:bg-ivory"
                            >
                              <span className="block font-serif text-xl text-night">{l.label}</span>
                              {l.description && (
                                <span className="mt-0.5 block text-xs text-taupe-deep">{l.description}</span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-3">
            <SelectionLink />
            <Link
              href="/contact"
              className="hidden min-h-11 items-center rounded-full bg-night px-5 py-2.5 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-night-soft sm:inline-flex"
            >
              Demander un devis
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-night hover:bg-beige lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile plein écran, organisé par catégories (hors du <header> :
          son flou d'arrière-plan empêcherait le positionnement plein écran). */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-ivory md:top-20 lg:hidden"
      >
        <nav aria-label="Navigation mobile" className="container-page flex min-h-full flex-col pb-10 pt-4">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className="border-b border-line py-4 font-serif text-2xl text-night"
          >
            Accueil
          </Link>
          {navGroups.map((group) => (
            <section key={group.label} className="border-b border-line py-5" aria-label={group.label}>
              <p className="eyebrow mb-2">{group.label}</p>
              <ul>
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      className={`flex min-h-11 items-center justify-between py-1.5 font-serif text-[1.6rem] leading-tight ${
                        isActive(l.href) ? "text-slate" : "text-night"
                      }`}
                    >
                      {l.label}
                      <span aria-hidden="true" className="text-base text-taupe">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <div className="mt-auto pt-8">
            <Link href="/contact" className={buttonClasses("primary", "w-full")}>
              Demander un devis
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
