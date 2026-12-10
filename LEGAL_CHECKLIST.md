# LEGAL_CHECKLIST — MAISON AVENUE

> ⚠️ **Les textes légaux du site sont des documents préparés, pas des documents validés.**
> Ils ont été rédigés sur la base du droit français, mais n'ont fait l'objet d'aucune relecture par un professionnel du droit. **Le site ne doit pas être considéré comme juridiquement prêt** tant que toutes les cases ci-dessous ne sont pas cochées.

Tant que `lastUpdated` est vide dans `src/content/legal.ts`, chaque page légale affiche un bandeau « Document en cours de finalisation ». Chaque information manquante apparaît surlignée en jaune « [À COMPLÉTER : …] ».

---

## 1. Informations à fournir

À renseigner dans **`src/content/legal.ts`** :

| Champ | Information | Utilisé dans | Fourni |
|---|---|---|---|
| `legalName` | Nom et prénom (entreprise individuelle) ou dénomination sociale | Mentions légales, CGV, formulaire de rétractation | ☐ |
| `legalForm` | Forme juridique (ex. Entrepreneur individuel – micro-entreprise, SASU…) | Mentions légales, CGV | ☐ |
| `shareCapital` | Capital social (sociétés uniquement) | Mentions légales | ☐ |
| `siret` | Numéro SIREN / SIRET | Mentions légales, CGV | ☐ |
| `registration` | Immatriculation RCS ou RNE, si applicable | Mentions légales | ☐ |
| `address` | Adresse du siège ou de domiciliation | Mentions légales, CGV, confidentialité | ☐ |
| `email` | E-mail de contact | Mentions légales, CGV | ☐ |
| `phone` | Téléphone (vérifier s'il est obligatoire dans votre situation) | Mentions légales | ☐ |
| `vatNumber` | N° TVA intracommunautaire, si assujetti | Mentions légales, CGV | ☐ |
| `vatMention` | « TVA non applicable, art. 293 B du CGI » ou « Prix TTC » | Sous chaque prix, CGV | ☐ |
| `publicationDirector` | Directeur·rice de la publication | Mentions légales | ☐ |
| `dataController` | Responsable du traitement des données | Confidentialité | ☐ |
| `privacyEmail` | E-mail pour les demandes RGPD (peut être le même) | Confidentialité | ☐ |
| `mediator` | Médiateur de la consommation : nom, site, adresse | CGV | ☐ |
| `insurance` | Assurance professionnelle (si souscrite) | — | ☐ |
| `lastUpdated` | Date de validation des textes (retire le bandeau d'avertissement) | Toutes les pages légales | ☐ |

À renseigner dans **`src/config/commerce.ts`** :

| Champ | Information | Fourni |
|---|---|---|
| `paymentMethods` | Moyens de paiement réellement acceptés pour les prestations | ☐ |
| `paymentTiming` | Moment du paiement (actuellement : après acceptation du devis, avant création) | ☐ confirmé |
| `quoteValidityDays` | Durée de validité d'un devis (actuellement 30 jours) | ☐ confirmé |

Champs à compléter directement dans les pages :

| Page | Élément | Fourni |
|---|---|---|
| `src/app/cgv/page.tsx` § 4.5 | Délai laissé au client pour envoyer ses corrections | ☐ |
| `src/app/cgv/page.tsx` § 5 | Rôle de chaque plateforme (vendeur « merchant of record » ou intermédiaire) | ☐ |
| `src/app/cgv/page.tsx` § 7 | Références exactes de la garantie de conformité des contenus numériques + encadré d'information obligatoire | ☐ |
| `src/app/licences/page.tsx` | Cession non exclusive ou exclusive des droits sur les créations sur mesure | ☐ |
| `src/app/confidentialite/page.tsx` | Confirmation des durées de conservation | ☐ |
| `src/app/confidentialite/page.tsx` | Mécanisme de transfert hors UE de Vercel et Resend (DPF / clauses types) | ☐ |

## 2. Validations juridiques à effectuer

### Statut et obligations générales
- ☐ Statut juridique créé et immatriculé avant toute vente.
- ☐ Régime de TVA confirmé (franchise en base ou assujettissement) et mention adaptée.
- ☐ Adhésion à un **médiateur de la consommation** (obligatoire pour vendre à des particuliers, articles L612-1 et suivants du Code de la consommation).
- ☐ Vérifier si la domiciliation à son adresse personnelle est possible et souhaitée (sinon, domiciliation commerciale).

### Mentions légales (LCEN, art. 6)
- ☐ Toutes les informations de l'éditeur renseignées.
- ☐ Coordonnées de l'hébergeur vérifiées (Vercel Inc. — adresse à confirmer sur vercel.com/legal).

### CGV
- ☐ Relecture complète par un professionnel (avocat, juriste, ou service juridique d'une CCI / chambre des métiers).
- ☐ Distinction prestations personnalisées / produits standardisés validée.
- ☐ Clause de formation du contrat (acceptation du devis) adaptée à votre processus réel.
- ☐ **Droit de rétractation des prestations** : prévoir dans le devis une case par laquelle le client demande expressément le démarrage avant la fin des 14 jours (L221-25) et reconnaît perdre son droit une fois la prestation pleinement exécutée (L221-28, 1°).
- ☐ **Droit de rétractation des produits numériques** : vérifier que **chaque plateforme** (Etsy, Payhip, Gumroad) recueille l'accord exprès pour l'accès immédiat **et** la reconnaissance de la perte du droit de rétractation, puis le confirme sur un support durable (L221-28, 13°). À défaut, le droit de rétractation de 14 jours s'applique.
- ☐ Garantie légale de conformité des contenus numériques : références vérifiées et encadré d'information ajouté.
- ☐ Informations précontractuelles (L221-5 et L111-1) : caractéristiques essentielles, prix, délais, identité, rétractation, garanties, médiation — vérifier qu'elles sont toutes accessibles avant la commande (fiches produits + CGV).
- ☐ Formulaire type de rétractation (annexe des CGV) relu.

### Propriété intellectuelle
- ☐ Clause de cession de droits validée (droits cédés, étendue, destination, lieu, durée : article L131-3 du Code de la propriété intellectuelle).
- ☐ Choix exclusif / non exclusif tranché.
- ☐ Droit de présenter les créations dans le portfolio : modalités de refus du client confirmées.
- ☐ Licences des polices et ressources utilisées dans vos créations clientes vérifiées (une police peut être gratuite pour le web mais pas pour l'impression ou un logo).

### Données personnelles (RGPD)
- ☐ Identité du responsable du traitement.
- ☐ Registre des traitements tenu (modèle simplifié CNIL disponible sur cnil.fr).
- ☐ Contrats de sous-traitance (DPA) acceptés chez Vercel et Resend ; mécanisme de transfert hors UE vérifié.
- ☐ Durées de conservation confirmées, y compris des pièces jointes reçues par e-mail (prévoir de les supprimer de votre messagerie après la prestation).
- ☐ Procédure de réponse aux demandes RGPD (délai d'un mois) : le formulaire de contact propose le type « Exercer mes droits sur mes données ».

### Cookies et traceurs
- ☐ Si la mesure d'audience est activée : bandeau vérifié (refus aussi simple que l'acceptation, retrait possible à tout moment), durée de conservation du choix (la CNIL recommande 6 mois) et page Cookies relues.
- ☐ Aucun autre script tiers ajouté sans mise à jour de la politique cookies.

## 3. Ce qui a déjà été mis en place techniquement

- Aucune information légale inventée : tous les champs manquants sont visibles et signalés.
- Aucun cookie ni traceur par défaut ; mesure d'audience uniquement après consentement, retrait aussi simple que l'acceptation.
- Formulaire : seules les données utiles sont demandées, consentement explicite, lien vers la politique de confidentialité, budget facultatif.
- Pas de faux avis, faux stocks, fausses promotions ou faux compteurs ; l'économie affichée sur le bundle est calculée à partir des prix réels.
- Les produits numériques non finalisés ne peuvent pas être achetés.
- Les réalisations fictives sont marquées « Concept de démonstration ».
