import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { LegalField } from "@/components/legal/LegalField";

export const metadata: Metadata = pageMetadata({
  title: "Licences d'utilisation et propriété intellectuelle",
  description:
    "Ce que vous pouvez faire des créations sur mesure et des produits numériques Maison Avenue : droits cédés, usages autorisés et interdits.",
  path: "/licences",
});

export default function LicencesPage() {
  return (
    <LegalLayout
      title="Licences d'utilisation"
      href="/licences"
      intro="Ce que vous pouvez faire, en toute clarté, des créations réalisées pour vous et des produits numériques achetés."
    >
      <h2>Créations sur mesure (prestations personnalisées)</h2>
      <p>
        Les créations réalisées par le Studio sont des œuvres protégées par le droit d&apos;auteur. Après paiement
        intégral du prix, le Studio cède au Client, à titre non exclusif{" "}
        <LegalField value={null} label="ou exclusif : choix à valider" />, les droits suivants sur les fichiers livrés :
      </p>
      <ul>
        <li>
          <strong>Droit de reproduction</strong> : reproduire les créations sur tout support papier et numérique ;
        </li>
        <li>
          <strong>Droit de représentation</strong> : diffuser les créations sur son site, ses réseaux sociaux, par
          e-mail, en rendez-vous ou dans son établissement ;
        </li>
        <li>
          <strong>Destination</strong> : la communication de l&apos;activité du Client (prestations Professionnels) ou son
          usage personnel et ses candidatures (prestations Particuliers) ;
        </li>
        <li>
          <strong>Territoire et durée</strong> : monde entier, pour la durée légale de protection des droits
          d&apos;auteur.
        </li>
      </ul>
      <p>
        Ne sont pas cédés : le droit de revendre les créations en tant que modèles, de les adapter pour un tiers, ni de
        les déposer à titre de marque sans accord écrit. Les éléments fournis par le Client restent sa propriété. Les
        polices de caractères, photographies ou illustrations de tiers éventuellement utilisées restent soumises à leur
        propre licence, communiquée au Client si nécessaire.
      </p>
      <p>
        Le Studio peut présenter la création dans son portfolio et sur ses réseaux, sauf refus exprimé par le Client au
        moment de la commande. Aucune information confidentielle n&apos;est diffusée.
      </p>

      <h2>Produits numériques (modèles standardisés)</h2>
      <p>
        L&apos;achat d&apos;un produit numérique confère une <strong>licence personnelle, non exclusive et non
        transférable</strong> d&apos;utilisation du fichier :
      </p>
      <ul>
        <li>
          <strong>Agendas et budget</strong> (Planificateur de budget, Agenda personnel) : usage personnel uniquement ;
        </li>
        <li>
          <strong>Modèles professionnels</strong> (Modèle de business plan, Tableau de suivi des ventes, Pack Lancement d&apos;activité) :
          usage dans le cadre de la propre activité de l&apos;acheteur, y compris pour présenter son business plan à un
          partenaire ou une banque.
        </li>
      </ul>
      <p>Sont interdits :</p>
      <ul>
        <li>la revente, le partage ou la redistribution du fichier, modifié ou non ;</li>
        <li>la mise à disposition du fichier en téléchargement, y compris gratuit ;</li>
        <li>l&apos;utilisation du modèle pour créer des produits destinés à la vente.</li>
      </ul>
      <p>
        Une question sur un usage particulier ? <Link href="/contact">Écrivez au studio</Link> avant de l&apos;utiliser.
      </p>

      <h2>Contenus du site</h2>
      <p>
        Les textes, maquettes et visuels du site sont protégés. Voir les <Link href="/mentions-legales">mentions
        légales</Link>.
      </p>
    </LegalLayout>
  );
}
