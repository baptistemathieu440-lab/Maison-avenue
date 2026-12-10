"use client";

import { openConsentManager } from "@/lib/consent";

export function ManageConsentButton({ className = "hover:text-white" }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentManager} className={`underline-offset-4 hover:underline ${className}`}>
      Gérer les cookies
    </button>
  );
}
