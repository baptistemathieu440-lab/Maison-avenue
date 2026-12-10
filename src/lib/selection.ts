"use client";

import { useSyncExternalStore } from "react";

/**
 * « Ma sélection » : offres mises de côté par le visiteur.
 * Stockée uniquement dans le navigateur (localStorage), jamais envoyée au serveur
 * sans action du visiteur. Fonctionnalité demandée par l'utilisateur : pas de consentement requis.
 */
const KEY = "ma-selection";
const EVENT = "ma-selection-change";
const EMPTY: string[] = [];

let cache: { raw: string | null; value: string[] } = { raw: null, value: EMPTY };

function read(): string[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  if (raw === cache.raw) return cache.value;
  let value: string[] = EMPTY;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) value = parsed.filter((v): v is string => typeof v === "string").slice(0, 50);
  } catch {
    value = EMPTY;
  }
  cache = { raw, value };
  return value;
}

function write(list: string[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* stockage indisponible (navigation privée stricte) : on ignore */
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) callback();
  };
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function useSelection(): string[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function toggleSelection(slug: string) {
  const list = read();
  write(list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]);
}

export function removeFromSelection(slug: string) {
  write(read().filter((s) => s !== slug));
}

export function clearSelection() {
  write([]);
}
