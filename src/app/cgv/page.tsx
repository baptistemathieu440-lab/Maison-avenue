import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { legal } from "@/content/legal";
import { commerce } from "@/config/commerce";
import { site } from "@/config/site";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { LegalField } from "@/components/legal/LegalField";

export const metadata: Metadata = pageMetadata({
  title: "Conditions générales de vente",
  description:
    "Conditions générales de vente de Maison Avenue : prestations personnalisées, produits numériques, livraison, droit de rétractation et garanties.",
  path: "/cgv",
});

export default function CgvPage() {
  return (
    <LegalLayout
      title="Conditions générales de vente"
      href="/cgv"
      intro="Ces conditions s'appliquent aux prestations personnalisées et aux produits numériques proposés par Maison Avenue."
    >
      <nav aria-label="Sommaire des CGV">
        <ol>
          <li><a href="#objet">Objet et champ d&apos;application</a></li>
          <li><a href="#vendeur">Identification du vendeur</a></li>
          <li><a href="#offres">Offres et prix</a></li>
          <li><a href="#prestations">Prestations personnalisées</a></li>
          <li><a href="#produits-numeriques">Produits numériques et livraison numérique</a></li>
          <li><a href="#retractation">Droit de rétractation</a></li>
          <li><a href="#garanties">Garanties légales</a></li>
          <li><a href="#propriete">Propriété intellectuelle et licences</a></li>
          <li><a href="#responsabilite">Responsabilité</a></li>
          <li><a href="#donnees">Données personnelles</a></li>
          <li><a href="#litiges">Réclamations, médiation et droit applicable</a></li>
          <li><a href="#formulaire-retractation">Annexe : formulaire de rétractation</a></li>
        </ol>
      </nav>

      <h2 id="objet">1. Objet et champ d&apos;application</h2>
      <p>
        Les présentes conditions générales de vente (CGV) régissent les ventes conclues entre {site.name} (le « Studio »)
        et toute personne (le « Client ») qui commande une prestation personnalisée ou achète un produit numérique.
        Elles distinguent :
      </p>
      <ul>
        <li>
          les <strong>prestations personnalisées</strong> : créations réalisées sur mesure à partir des informations du
          Client (Business Identity Pack, Social Media Pack, Restaurant &amp; Menu Pack, CV Signature, Career Bundle,
          prestations sur devis) ;
        </li>
        <li>
          les <strong>produits numériques standardisés</strong> : fichiers modèles identiques pour tous les acheteurs
          (planners, templates, tableurs).
        </li>
      </ul>
      <p>
        Le Client déclare avoir pris connaissance des CGV avant toute commande. Les CGV applicables sont celles en
        vigueur à la date de la commande.
      </p>

      <h2 id="vendeur">2. Identification du vendeur</h2>
      <ul>
        <li>
          <LegalField value={legal.legalName} label="nom ou dénomination sociale" />, <LegalField value={legal.legalForm} label="forme juridique" />
        </li>
        <li>
          SIREN / SIRET : <LegalField value={legal.siret} label="numéro SIREN ou SIRET" />
        </li>
        <li>
          Adresse : <LegalField value={legal.address} label="adresse" />
        </li>
        <li>
          E-mail : <LegalField value={legal.email} label="e-mail" />
        </li>
        <li>
          TVA : <LegalField value={legal.vatNumber ?? legal.vatMention} label="numéro de TVA ou mention « TVA non applicable, art. 293 B du CGI »" />
        </li>
      </ul>

      <h2 id="offres">3. Offres et prix</h2>
      <p>
        Les caractéristiques essentielles de chaque offre (contenu inclus, formats, délai indicatif, nombre de
        corrections, éléments non compris) sont décrites sur sa fiche dans la <Link href="/boutique">boutique</Link>.
      </p>
      <p>
        Les prix sont indiqués en euros. <LegalField value={legal.vatMention} label="mention TVA (ex. « TVA non applicable, art. 293 B du CGI » ou « Prix TTC »)" />. Les
        prix affichés sont des prix de lancement susceptibles d&apos;évoluer ; le prix applicable est celui confirmé au
        Client au moment de la commande. Aucun supplément n&apos;est facturé sans accord écrit préalable du Client.
      </p>

      <h2 id="prestations">4. Prestations personnalisées</h2>
      <h3>4.1 Commande</h3>
      <p>
        Le Client formule sa demande via le <Link href="/contact">formulaire de contact</Link>. Le Studio lui adresse
        par e-mail une confirmation ou un devis précisant le contenu, le prix, le délai et les modalités de paiement.
        Un devis est valable {commerce.quoteValidityDays} jours. Le contrat est formé à l&apos;acceptation écrite du
        devis (ou de la confirmation) par le Client. L&apos;envoi du formulaire ne vaut pas commande et n&apos;entraîne
        aucun paiement.
      </p>
      <h3>4.2 Paiement</h3>
      <p>
        {commerce.paymentTiming}{" "}
        {commerce.paymentMethods.length ? (
          <>Moyens de paiement acceptés : {commerce.paymentMethods.join(", ")}.</>
        ) : (
          <LegalField value={null} label="moyens de paiement acceptés" />
        )}{" "}
        Une facture est remise au Client. La commande n&apos;est considérée comme payée qu&apos;à réception effective
        du paiement.
      </p>
      <h3>4.3 Informations à fournir</h3>
      <p>
        Le Client fournit les contenus nécessaires (textes, logo, photos, informations) et garantit qu&apos;il dispose
        des droits sur ces éléments. Il est seul responsable de l&apos;exactitude des informations transmises (prix,
        coordonnées, allergènes, parcours, etc.).
      </p>
      <h3>4.4 Délais</h3>
      <p>
        Les délais figurant sur les fiches sont indicatifs et exprimés en jours ouvrés. {commerce.leadTimeStart} Le
        Studio informe le Client sans délai de tout retard prévisible. En cas de dépassement important d&apos;un délai
        convenu, le Client peut exercer les droits prévus par le Code de la consommation.
      </p>
      <h3>4.5 Corrections</h3>
      <p>
        Sauf mention différente sur la fiche, une série de corrections est incluse : le Client regroupe ses demandes de
        modification en un seul retour, dans un délai de <LegalField value={null} label="délai de retour, ex. 14 jours" /> après
        la présentation de la première version. Les modifications qui changent la nature de la demande initiale ou les
        séries de corrections supplémentaires font l&apos;objet d&apos;un devis.
      </p>
      <h3>4.6 Livraison</h3>
      <p>
        {commerce.serviceDelivery} Les formats livrés sont ceux indiqués sur la fiche. Les fichiers sources modifiables
        ne sont pas inclus, sauf mention contraire ou option souscrite. Le Client est invité à conserver une copie des
        fichiers livrés.
      </p>

      <h2 id="produits-numeriques">5. Produits numériques et livraison numérique</h2>
      <p>
        Les produits numériques sont des fichiers standardisés. Leur contenu, leurs formats et leur compatibilité sont
        décrits sur chaque fiche. Un produit n&apos;est proposé à la vente que lorsque les fichiers définitifs sont
        disponibles.
      </p>
      <p>
        L&apos;achat, le paiement et la livraison sont réalisés via une plateforme tierce (Etsy, Payhip ou Gumroad,
        selon le produit). Le fichier est mis à disposition par la plateforme après confirmation du paiement, par
        téléchargement ou par e-mail. Les conditions de la plateforme s&apos;appliquent également.{" "}
        <LegalField value={null} label="préciser, pour chaque plateforme utilisée, si elle agit comme vendeur (merchant of record) ou comme intermédiaire" />
      </p>
      <p>
        En cas de difficulté de téléchargement, le Client peut contacter le Studio via le{" "}
        <Link href="/contact">formulaire de contact</Link>.
      </p>

      <h2 id="retractation">6. Droit de rétractation</h2>
      <p>
        Le Client consommateur dispose d&apos;un délai de <strong>14 jours</strong> pour se rétracter d&apos;un contrat
        conclu à distance, sans avoir à motiver sa décision (article L221-18 du Code de la consommation). Ce délai court
        à compter de la conclusion du contrat pour les prestations de services et les contenus numériques.
      </p>
      <h3>6.1 Prestations personnalisées</h3>
      <p>
        Si le Client souhaite que la prestation commence avant la fin du délai de rétractation, il en fait la demande
        expresse, par écrit, au moment de l&apos;acceptation du devis (article L221-25). S&apos;il se rétracte ensuite,
        il verse un montant proportionnel au travail déjà réalisé jusqu&apos;à la communication de sa décision.
      </p>
      <p>
        Le droit de rétractation ne peut plus être exercé lorsque la prestation a été pleinement exécutée avant la fin
        du délai, avec l&apos;accord préalable exprès du Client et sa reconnaissance qu&apos;il perd ce droit une fois la
        prestation pleinement exécutée (article L221-28, 1°).
      </p>
      <h3>6.2 Produits numériques</h3>
      <p>
        Le droit de rétractation s&apos;applique aux produits numériques, <strong>sauf</strong> si l&apos;exécution
        (accès ou téléchargement) a commencé après l&apos;accord préalable exprès du Client et sa reconnaissance
        expresse qu&apos;il perd ainsi son droit de rétractation (article L221-28, 13°). Cet accord et cette
        reconnaissance doivent être recueillis au moment de l&apos;achat, puis confirmés au Client sur un support
        durable. À défaut, le droit de rétractation reste applicable.
      </p>
      <h3>6.3 Exercice du droit</h3>
      <p>
        Le Client notifie sa décision par une déclaration dénuée d&apos;ambiguïté (via le{" "}
        <Link href="/contact">formulaire de contact</Link> ou par e-mail à{" "}
        <LegalField value={legal.email} label="e-mail" />), en utilisant s&apos;il le souhaite le formulaire figurant en
        annexe. Le remboursement intervient dans un délai de 14 jours, par le même moyen de paiement que celui utilisé
        pour la transaction initiale, sauf accord contraire.
      </p>

      <h2 id="garanties">7. Garanties légales</h2>
      <p>
        Les contenus numériques fournis au Client consommateur bénéficient de la garantie légale de conformité prévue
        aux articles L224-25-12 et suivants du Code de la consommation. En cas de défaut de conformité, le Client peut
        obtenir la mise en conformité du contenu numérique, ou à défaut une réduction du prix ou la résolution du
        contrat, dans les conditions prévues par ces articles.{" "}
        <LegalField value={null} label="vérifier les références et ajouter l'encadré d'information obligatoire sur la garantie légale de conformité des contenus numériques" />
      </p>
      <p>
        Pour les prestations personnalisées, le Studio s&apos;engage à livrer une création conforme au contenu décrit
        dans le devis accepté.
      </p>

      <h2 id="propriete">8. Propriété intellectuelle et licences</h2>
      <p>
        Les droits d&apos;utilisation des créations et des produits numériques sont définis sur la page{" "}
        <Link href="/licences">Licences d&apos;utilisation</Link>, qui fait partie intégrante des présentes CGV.
      </p>

      <h2 id="responsabilite">9. Responsabilité</h2>
      <p>
        Le Studio est tenu d&apos;une obligation de moyens dans la réalisation des prestations. Il ne peut être tenu
        responsable des erreurs figurant dans les contenus fournis et validés par le Client, ni de l&apos;usage fait des
        fichiers après leur livraison. Les modèles de business plan, de budget et de suivi des ventes sont des outils
        d&apos;organisation et ne constituent pas un conseil financier, comptable ou juridique.
      </p>

      <h2 id="donnees">10. Données personnelles</h2>
      <p>
        Les données du Client sont traitées conformément à la{" "}
        <Link href="/confidentialite">politique de confidentialité</Link>.
      </p>

      <h2 id="litiges">11. Réclamations, médiation et droit applicable</h2>
      <p>
        Toute réclamation peut être adressée au Studio via le <Link href="/contact">formulaire de contact</Link>.
      </p>
      <p>
        Conformément aux articles L611-1 et suivants du Code de la consommation, le Client consommateur peut recourir
        gratuitement au médiateur de la consommation suivant, après une réclamation écrite préalable restée sans
        solution :{" "}
        {legal.mediator ? (
          <>
            {legal.mediator.name}, {legal.mediator.address},{" "}
            <a href={legal.mediator.website} target="_blank" rel="noopener noreferrer">
              {legal.mediator.website}
            </a>
          </>
        ) : (
          <LegalField value={null} label="nom, adresse et site du médiateur de la consommation" />
        )}
        .
      </p>
      <p>
        Les présentes CGV sont soumises au droit français. À défaut de résolution amiable, le litige est porté devant
        les juridictions compétentes dans les conditions de droit commun.
      </p>

      <h2 id="formulaire-retractation">Annexe : modèle de formulaire de rétractation</h2>
      <p>
        <em>(Veuillez compléter et renvoyer le présent formulaire uniquement si vous souhaitez vous rétracter du
        contrat.)</em>
      </p>
      <div className="border border-line bg-white p-6 text-sm">
        <p>
          À l&apos;attention de <LegalField value={legal.legalName} label="nom" />,{" "}
          <LegalField value={legal.address} label="adresse" />, <LegalField value={legal.email} label="e-mail" /> :
        </p>
        <p>
          Je/Nous (*) vous notifie/notifions (*) par la présente ma/notre (*) rétractation du contrat portant sur la
          vente du bien (*)/pour la prestation de services (*) ci-dessous :
        </p>
        <ul>
          <li>Commandé le (*)/reçu le (*) :</li>
          <li>Nom du (des) consommateur(s) :</li>
          <li>Adresse du (des) consommateur(s) :</li>
          <li>Signature du (des) consommateur(s) (uniquement en cas de notification du présent formulaire sur papier) :</li>
          <li>Date :</li>
        </ul>
        <p>(*) Rayez la mention inutile.</p>
      </div>
    </LegalLayout>
  );
}
