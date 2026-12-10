/** Affiche une information légale, ou un champ jaune « À compléter » si elle manque. */
export function LegalField({ value, label }: { value: string | null | undefined; label: string }) {
  if (value) return <>{value}</>;
  return <span className="placeholder-field">[À COMPLÉTER : {label}]</span>;
}
