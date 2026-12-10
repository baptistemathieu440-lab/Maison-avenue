"use client";

import Script from "next/script";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { analyticsConfig, analyticsEnabled } from "@/config/analytics";
import { onConsentChange, readConsent, writeConsent } from "@/lib/consent";

/**
 * Bandeau de consentement + chargement conditionnel de la mesure d'audience.
 * Rendu uniquement si un outil d'audience est configuré : sinon, rien n'est
 * affiché et aucun script tiers n'est chargé.
 */
export function ConsentManager() {
  const consent = useSyncExternalStore(onConsentChange, readConsent, () => null);
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener("ma-consent-open", open);
    return () => window.removeEventListener("ma-consent-open", open);
  }, []);

  if (!analyticsEnabled) return null;

  const choose = (value: "granted" | "denied") => {
    const wasGranted = readConsent() === "granted";
    writeConsent(value);
    setReopened(false);
    // Retrait du consentement : on recharge pour décharger le script déjà présent.
    if (wasGranted && value === "denied") window.location.reload();
  };

  const showBanner = consent === null || reopened;

  return (
    <>
      {consent === "granted" && analyticsConfig.provider === "plausible" && (
        <Script
          src={analyticsConfig.plausibleScriptUrl}
          data-domain={analyticsConfig.plausibleDomain}
          strategy="afterInteractive"
        />
      )}
      {showBanner && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="consent-title"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl border border-line bg-white p-5 text-sm text-night shadow-[0_10px_40px_-20px_rgba(29,45,64,0.35)] md:bottom-6 md:p-6"
        >
          <h2 id="consent-title" className="font-serif text-xl">
            Mesure d&apos;audience
          </h2>
          <p className="mt-2 leading-relaxed text-taupe-deep">
            Avec votre accord, nous mesurons la fréquentation du site de façon anonyme pour l&apos;améliorer. Aucune
            publicité, aucun profilage. Vous pouvez changer d&apos;avis à tout moment via « Gérer les cookies » en bas de
            page.{" "}
            <Link href="/cookies" className="underline underline-offset-4">
              En savoir plus
            </Link>
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => choose("denied")}
              className="min-h-11 flex-1 rounded-full border border-night/25 px-5 py-2.5 font-semibold hover:border-night"
            >
              Refuser
            </button>
            <button
              type="button"
              onClick={() => choose("granted")}
              className="min-h-11 flex-1 rounded-full bg-night px-5 py-2.5 font-semibold text-ivory hover:bg-night-soft"
            >
              Accepter
            </button>
          </div>
        </div>
      )}
    </>
  );
}
