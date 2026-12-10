import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { analyticsEnabled } from "@/config/analytics";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { ManageConsentButton } from "@/components/consent/ManageConsentButton";

export const metadata: Metadata = pageMetadata({
  title: "Politique relative aux cookies",
  description:
    "Cookies et traceurs utilisés sur le site Maison Avenue, et comment gérer votre consentement.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <LegalLayout title="Cookies et traceurs" href="/cookies">
      <h2>Ce que fait ce site</h2>
      <p>
        Le site Maison Avenue ne dépose <strong>aucun cookie publicitaire</strong> et n&apos;utilise aucun outil de
        suivi publicitaire ou de réseau social.
      </p>
      {analyticsEnabled ? (
        <>
          <p>
            Une mesure d&apos;audience (Plausible Analytics) peut être activée <strong>uniquement si vous
            l&apos;acceptez</strong> via le bandeau affiché lors de votre première visite. Cet outil ne dépose pas de
            cookie et ne permet pas de vous suivre d&apos;un site à l&apos;autre.
          </p>
          <p>
            Votre choix est mémorisé dans le stockage local de votre navigateur (clé « ma-consent-analytics ») afin de
            ne pas vous le redemander à chaque page. Il est conservé jusqu&apos;à ce que vous le modifiez ou effaciez les
            données de votre navigateur. <em>Durée de conservation à confirmer (la CNIL recommande 6 mois).</em>
          </p>
          <p>
            Si vous utilisez la fonction « Ma sélection » (cœur sur les offres), la liste des offres mises de côté est
            enregistrée dans le stockage local de votre navigateur (clé « ma-selection »). Elle sert uniquement à
            afficher votre sélection, n&apos;est jamais transmise au studio sans action de votre part et peut être
            effacée à tout moment depuis la page Ma sélection (« Vider la sélection »).
          </p>
          <h2>Modifier votre choix</h2>
          <p>
            Vous pouvez accepter ou refuser à tout moment, aussi simplement que lors de votre premier choix :{" "}
            <ManageConsentButton className="font-semibold text-night underline" />.
          </p>
        </>
      ) : (
        <p>
          Aucun outil de mesure d&apos;audience n&apos;est actif à ce jour. Si un tel outil est ajouté, il ne sera chargé
          qu&apos;après votre accord explicite, et vous pourrez retirer cet accord à tout moment depuis le pied de page.
        </p>
      )}
      <h2>Stockage strictement nécessaire</h2>
      <p>
        Le fonctionnement technique du site (navigation, formulaire) ne nécessite pas de cookie. L&apos;hébergeur peut
        utiliser des mécanismes techniques indispensables à la sécurité et à la diffusion du site, exemptés de
        consentement.
      </p>
      <h2>Sites tiers</h2>
      <p>
        Lorsque vous cliquez sur « Acheter », vous êtes redirigé vers une plateforme de vente (Etsy, Payhip ou Gumroad)
        qui applique sa propre politique en matière de cookies.
      </p>
      <p>
        Pour en savoir plus sur vos données : <Link href="/confidentialite">politique de confidentialité</Link>.
      </p>
    </LegalLayout>
  );
}
