import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { legal, processors } from "@/content/legal";
import { analyticsEnabled } from "@/config/analytics";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { LegalField } from "@/components/legal/LegalField";

export const metadata: Metadata = pageMetadata({
  title: "Politique de confidentialité",
  description:
    "Comment Maison Avenue collecte, utilise et protège vos données personnelles, et comment exercer vos droits.",
  path: "/confidentialite",
});

export default function ConfidentialitePage() {
  return (
    <LegalLayout
      title="Politique de confidentialité"
      href="/confidentialite"
      intro="Le studio ne collecte que les données nécessaires pour répondre à vos demandes et réaliser vos commandes. Elles ne sont jamais revendues."
    >
      <h2>Responsable du traitement</h2>
      <p>
        <LegalField value={legal.dataController} label="identité du responsable du traitement" />,{" "}
        <LegalField value={legal.address} label="adresse" />. Contact pour vos données :{" "}
        <LegalField value={legal.privacyEmail ?? legal.email} label="e-mail dédié aux demandes RGPD" /> ou le{" "}
        <Link href="/contact?type=rgpd">formulaire de contact</Link> (type de demande « Exercer mes droits sur mes
        données »).
      </p>

      <h2>Données collectées et finalités</h2>
      <h3>Formulaire de contact et de commande</h3>
      <ul>
        <li>
          <strong>Données</strong> : nom, prénom, adresse e-mail, type de demande, produit concerné, budget indicatif
          (facultatif), description du besoin, pièce jointe (facultative).
        </li>
        <li>
          <strong>Finalités</strong> : répondre à votre demande, établir un devis, réaliser et livrer la prestation
          commandée, assurer le suivi de la relation.
        </li>
        <li>
          <strong>Base légale</strong> : mesures précontractuelles prises à votre demande et exécution du contrat
          (article 6.1.b du RGPD) ; intérêt légitime du studio à répondre aux questions générales (article 6.1.f).
        </li>
        <li>
          <strong>Durée de conservation</strong> : 3 ans à compter du dernier contact si aucune commande n&apos;est
          passée ; pour les clients, durée de la relation contractuelle puis archivage pendant les durées légales
          (notamment 10 ans pour les pièces comptables). Les pièces jointes sont supprimées une fois la prestation
          terminée, sauf nécessité de preuve. <LegalField value={null} label="confirmer ces durées" />
        </li>
      </ul>
      <h3>Achats de produits numériques</h3>
      <p>
        Les achats de produits numériques sont réalisés sur une plateforme tierce (Etsy, Payhip ou Gumroad). Les données
        de paiement et de livraison sont collectées par cette plateforme, selon sa propre politique de confidentialité.
        Le site ne collecte aucune donnée bancaire.
      </p>
      <h3>Mesure d&apos;audience</h3>
      <p>
        {analyticsEnabled
          ? "Avec votre accord uniquement, une mesure d'audience anonyme est réalisée avec Plausible Analytics (sans cookie, sans profilage). Vous pouvez retirer votre accord à tout moment via le lien « Gérer les cookies » en bas de page."
          : "Aucun outil de mesure d'audience n'est actuellement utilisé sur ce site."}
      </p>
      <h3>Journaux techniques</h3>
      <p>
        L&apos;hébergeur conserve des journaux techniques (adresse IP, date, page demandée) pour assurer la sécurité et
        le bon fonctionnement du site, pour une durée limitée définie par ses propres conditions.
      </p>

      <h2>Destinataires et sous-traitants</h2>
      <p>Vos données sont destinées au seul studio. Elles transitent par les prestataires techniques suivants :</p>
      <ul>
        {processors.map((p) => (
          <li key={p.name}>
            <strong>{p.name}</strong> : {p.purpose}. Localisation : {p.location}.
          </li>
        ))}
      </ul>
      <p>
        Lorsque des données sont transférées hors de l&apos;Union européenne, ces transferts sont encadrés par les
        mécanismes prévus par le RGPD (décision d&apos;adéquation ou clauses contractuelles types).{" "}
        <LegalField value={null} label="vérifier le mécanisme de transfert de chaque prestataire" />
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous disposez des droits d&apos;accès, de rectification, d&apos;effacement, de limitation, d&apos;opposition et
        de portabilité de vos données, ainsi que du droit de définir des directives relatives à leur sort après votre
        décès. Lorsque le traitement repose sur votre consentement, vous pouvez le retirer à tout moment.
      </p>
      <p>
        Pour exercer ces droits, utilisez le <Link href="/contact?type=rgpd">formulaire de contact</Link> ou écrivez à{" "}
        <LegalField value={legal.privacyEmail ?? legal.email} label="e-mail dédié aux demandes RGPD" />. Une réponse vous
        est apportée dans un délai d&apos;un mois. Un justificatif d&apos;identité peut vous être demandé en cas de doute
        raisonnable.
      </p>
      <p>
        Vous pouvez également introduire une réclamation auprès de la CNIL :{" "}
        <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">
          www.cnil.fr
        </a>
        .
      </p>

      <h2>Sécurité</h2>
      <p>
        Le site est servi exclusivement en HTTPS. Les formulaires sont validés côté serveur, les pièces jointes sont
        contrôlées (format et taille) et les clés d&apos;accès aux services techniques ne sont jamais exposées.
      </p>
    </LegalLayout>
  );
}
