"use client";

import { analyticsEnabled, type AnalyticsEvent } from "@/config/analytics";
import { readConsent } from "./consent";

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
  }
}

/**
 * Enregistre un événement commercial, uniquement si la mesure d'audience
 * est configurée ET acceptée. Sinon, ne fait rien.
 */
export function track(event: AnalyticsEvent) {
  if (!analyticsEnabled || readConsent() !== "granted") return;
  window.plausible?.(event.name, { props: event.props });
}
