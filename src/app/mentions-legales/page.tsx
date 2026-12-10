import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { legal } from "@/content/legal";
import { site } from "@/config/site";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { LegalField } from "@/components/legal/LegalField";

export const metadata: Metadata = pageMetadata({
  title: "Mentions légales",
  description:
    "Mentions légales du site Maison Avenue : éditeur, publication, hébergement et propriété intellectuelle.",
  path: "/mentions-legales",
});

export default function MentionsLegalesPage() {
  return (
    <LegalLayout title="Mentions légales" href="/mentions-legales">
      <h2>Éditeur du site</h2>
      <p>
        Le site {site.url.replace(/^https?:\/\//, "")} est édité par :
      </p>
      <ul>
        <li>
          Nom ou dénomination : <LegalField value={legal.legalName} label="nom ou dénomination sociale" />
        </li>
        <li>
          Nom commercial : {site.name}
        </li>
        <li>
          Forme juridique : <LegalField value={legal.legalForm} label="forme juridique" />
        </li>
        {legal.shareCapital && <li>Capital social : {legal.shareCapital}</li>}
        <li>
          SIREN / SIRET : <LegalField value={legal.siret} label="numéro SIREN ou SIRET" />
        </li>
        <li>
          Immatriculation : <LegalField value={legal.registration} label="RCS / RNE, si applicable" />
        </li>
        <li>
          Adresse : <LegalField value={legal.address} label="adresse du siège ou de domiciliation" />
        </li>
        <li>
          E-mail : <LegalField value={legal.email} label="adresse e-mail de contact" />
        </li>
        <li>
          Téléphone : <LegalField value={legal.phone} label="téléphone, si applicable" />
        </li>
        <li>
          TVA intracommunautaire : <LegalField value={legal.vatNumber} label="numéro de TVA ou mention de non-assujettissement" />
        </li>
      </ul>

      <h2>Directeur de la publication</h2>
      <p>
        <LegalField value={legal.publicationDirector} label="nom du directeur ou de la directrice de la publication" />
      </p>

      <h2>Hébergement</h2>
      <p>
        {legal.host.name}, {legal.host.address}.{" "}
        <a href={legal.host.website} target="_blank" rel="noopener noreferrer">
          {legal.host.website.replace("https://", "")}
        </a>
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        L&apos;ensemble des contenus de ce site (textes, maquettes, visuels, logotype, mise en page) est protégé par le
        droit d&apos;auteur. Toute reproduction ou représentation, totale ou partielle, sans autorisation écrite préalable
        est interdite. Les réalisations présentées comme « Concept de démonstration » sont des créations originales du
        studio ; les marques et personnes qui y figurent sont fictives.
      </p>
      <p>
        Les typographies utilisées (Cormorant Garamond et Manrope) sont distribuées sous licence SIL Open Font License.
      </p>

      <h2>Données personnelles et cookies</h2>
      <p>
        Voir la <Link href="/confidentialite">politique de confidentialité</Link> et la{" "}
        <Link href="/cookies">politique relative aux cookies</Link>.
      </p>

      <h2>Contact</h2>
      <p>
        Pour toute question relative au site : <Link href="/contact">formulaire de contact</Link>.
      </p>
    </LegalLayout>
  );
}
