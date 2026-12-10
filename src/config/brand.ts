/**
 * Palette officielle MAISON AVENUE (référence documentaire).
 * Les valeurs utilisées par le site sont définies dans src/app/globals.css
 * (bloc @theme). Si vous modifiez une couleur, modifiez-la aux deux endroits.
 *
 * Typographies : Cormorant Garamond (titres, serif) et Manrope (texte, sans-serif),
 * toutes deux sous licence SIL Open Font License (usage commercial autorisé),
 * auto-hébergées par next/font : aucune requête vers Google côté visiteur.
 * Pour changer de police : src/app/layout.tsx.
 */
export const palette = {
  ivory: "#F8F6F1", // fond principal
  beige: "#EAE3D8", // sections secondaires
  taupe: "#8C8174", // détails, filets, éléments décoratifs
  taupeDeep: "#675D51", // petits textes secondaires (contraste accessible)
  slate: "#50677D", // bleu ardoise, accents
  night: "#1D2D40", // titres, textes importants, boutons
  white: "#FFFFFF",
} as const;
