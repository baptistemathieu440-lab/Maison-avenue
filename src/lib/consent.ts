"use client";

/** Stockage local du choix de consentement (aucun cookie déposé par le site). */
export type ConsentValue = "granted" | "denied";

const KEY = "ma-consent-analytics";
const EVENT = "ma-consent-change";

export function readConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: ConsentValue) {
  try {
    window.localStorage.setItem(KEY, value);
  } catch {
    /* stockage indisponible : le choix vaut pour la session */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: value }));
}

export function onConsentChange(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Ouvre le panneau de gestion du consentement (lien « Gérer les cookies »). */
export function openConsentManager() {
  window.dispatchEvent(new CustomEvent("ma-consent-open"));
}
