/** Met en minuscules et retire les accents, pour une recherche tolérante (« CV » = « cv », « numérique » = « numerique »). */
export function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/** Vrai si chaque mot de la recherche figure dans le texte. */
export function matchesQuery(text: string, query: string) {
  const haystack = normalize(text);
  return normalize(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => haystack.includes(w));
}
