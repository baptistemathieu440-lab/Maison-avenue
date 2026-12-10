const defaultSteps = [
  {
    title: "Vous choisissez",
    text: "Une prestation ou un produit, avec un prix et un contenu clairement définis.",
  },
  {
    title: "Vous nous écrivez",
    text: "Le formulaire rassemble l'essentiel. Le studio revient vers vous avec une confirmation ou un devis précis.",
  },
  {
    title: "Nous créons",
    text: "Une première version vous est présentée, puis ajustée selon vos retours (une série de corrections incluse).",
  },
  {
    title: "Vous recevez",
    text: "Les fichiers finaux, aux formats annoncés, prêts à être imprimés, partagés ou publiés.",
  },
];

export function ProcessSteps({ steps = defaultSteps, dark = false }: { steps?: { title: string; text: string }[]; dark?: boolean }) {
  return (
    <ol className="grid gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className={`p-7 md:p-8 ${dark ? "bg-night-soft" : "bg-white"}`}>
          <span className={`font-serif text-5xl ${dark ? "text-beige/60" : "text-taupe/70"}`} aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className={`mt-6 text-2xl ${dark ? "text-ivory" : "text-night"}`}>
            <span className="sr-only">Étape {i + 1} : </span>
            {s.title}
          </h3>
          <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-beige" : "text-taupe-deep"}`}>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
