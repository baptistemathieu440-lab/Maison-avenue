# MAISON AVENUE

*Make every detail matter.* · Design · Documents · Produits numériques

Site du studio créatif MAISON AVENUE : présentation des univers Business et Personal, boutique (prestations sur mesure et produits numériques), portfolio, FAQ, formulaire de contact fonctionnel et pages légales préparées.

- **Stack** : Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Lucide Icons · Zod
- **Hébergement prévu** : Vercel
- **Aucune base de données**, aucun espace client, aucun paiement sur le site : les achats numériques passent par Etsy, Payhip ou Gumroad.

Documents associés :

| Fichier | Contenu |
|---|---|
| [`LAUNCH_CHECKLIST.md`](LAUNCH_CHECKLIST.md) | Ce qui fonctionne, ce qu'il reste à configurer, ce qu'il faut valider avant le lancement |
| [`LEGAL_CHECKLIST.md`](LEGAL_CHECKLIST.md) | Informations légales à fournir et validations juridiques |
| [`ENVIRONMENT.md`](ENVIRONMENT.md) / [`.env.example`](.env.example) | Variables d'environnement (sans aucune clé réelle) |
| [`docs/SEO.md`](docs/SEO.md) | Stratégie de référencement |

---

## 1. Lancer le projet

Prérequis : Node.js 22 ou plus récent.

```bash
npm install
cp .env.example .env.local   # puis complétez les valeurs (voir ENVIRONMENT.md)
npm run dev                  # http://localhost:3000
```

Autres commandes :

```bash
npm run build      # build de production (vérifie aussi TypeScript)
npm start          # sert le build de production
npm run lint       # ESLint
npm run typecheck  # TypeScript seul
npm test           # tests du catalogue (liens d'achat, disponibilité, cohérence)
```

## 2. Où modifier quoi

Tout le contenu modifiable est centralisé ; vous n'avez pas à toucher aux pages.

| Je veux modifier… | Fichier |
|---|---|
| Nom, signature, e-mail public, réseaux sociaux, délai de réponse | `src/config/site.ts` |
| Couleurs | `src/app/globals.css` (bloc `@theme`) et `src/config/brand.ts` |
| Typographies | `src/app/layout.tsx` |
| Produits, prix, descriptions, délais, liens d'achat | `src/content/products.ts` |
| Processus commercial (paiement, livraison, validité des devis) | `src/config/commerce.ts` |
| FAQ | `src/content/faq.ts` |
| Portfolio | `src/content/portfolio.ts` |
| Informations légales (SIRET, adresse, médiateur…) | `src/content/legal.ts` |
| Menus de navigation | `src/config/navigation.ts` |
| Mesure d'audience | variables d'environnement (voir § 8) |

## 3. Modifier les tarifs

Dans `src/content/products.ts`, changez la valeur `price` du produit (en euros) :

```ts
slug: "cv-signature",
price: 39,   // ← nouveau prix
```

Le prix est mis à jour partout : cartes, fiches, comparatif Personal, données structurées, formulaire. Pensez à adapter le texte `seo.description` s'il mentionne le prix.

La mention TVA affichée sous les prix se règle dans `src/content/legal.ts` → `vatMention`.

## 4. Ajouter un produit

1. Dans `src/content/products.ts`, copiez un bloc existant du même type (`kind: "service"` pour une prestation, `kind: "digital"` pour un fichier téléchargeable).
2. Donnez-lui un `slug` unique (minuscules et tirets) : il devient l'URL `/boutique/<slug>`.
3. Renseignez toutes les rubriques : contenu inclus, formats, délai, éléments non compris… Les fiches sont générées automatiquement, ainsi que le sitemap.
4. Lancez `npm test` : il vérifie la cohérence du catalogue.

Catégories disponibles : `business`, `personal`, `digital`, `bundles` (un produit peut en avoir plusieurs).

## 5. Changer les images

Par défaut, chaque produit et chaque projet du portfolio affiche une **maquette originale dessinée en SVG** (`src/components/mockups/Mockup.tsx`), marquée « Concept de démonstration ».

Pour la remplacer par une vraie image :

1. Déposez le fichier dans `public/images/produits/` ou `public/images/portfolio/` (WebP conseillé, 1600 px de large, ratio 4:3).
2. Indiquez son chemin dans le champ `image` :

```ts
visual: {
  mockup: "cv",
  image: "/images/produits/cv-signature.webp",
  alt: "CV Signature présenté sur un bureau",
},
```

L'image est automatiquement optimisée (AVIF/WebP, tailles adaptées) et la mention « Concept de démonstration » disparaît. Pour le portfolio, passez aussi `demo: false` pour un vrai projet (et n'indiquez un nom de client qu'avec son accord écrit).

## 6. Configurer les liens de paiement (produits numériques)

Un produit numérique n'affiche un bouton **« Acheter »** que si **deux conditions** sont réunies :

1. `ready: true` : les fichiers définitifs existent et ont été vérifiés ;
2. `purchase` contient un lien réel vers Etsy, Payhip ou Gumroad.

```ts
ready: true,
purchase: { platform: "payhip", url: "https://payhip.com/b/AbCd" },
```

Sinon, la fiche affiche « En préparation » et un bouton « Être prévenu de sa sortie » qui ouvre le formulaire de contact.

Le site vérifie que le lien est en `https://` et appartient bien au domaine de la plateforme indiquée (etsy.com, payhip.com, gumroad.com et ses sous-domaines) : un lien mal saisi n'est pas affiché.

Sur la plateforme choisie, vérifiez avant d'activer la vente :
- que le fichier livré est le bon ;
- que l'acheteur donne son **accord exprès pour l'accès immédiat** et **reconnaît perdre son droit de rétractation** (sinon, le droit de rétractation de 14 jours s'applique) ;
- que la TVA est correctement gérée.

## 7. Connecter le formulaire de contact

Le formulaire envoie les demandes par e-mail via [Resend](https://resend.com) (offre gratuite suffisante au lancement).

1. Créez un compte Resend.
2. Ajoutez et **vérifiez votre domaine** (enregistrements DNS fournis par Resend). Sans domaine vérifié, Resend ne permet d'envoyer qu'à votre propre adresse, et l'accusé de réception au client ne fonctionnera pas.
3. Créez une clé API.
4. Renseignez dans Vercel : `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (adresse du domaine vérifié) et, si souhaité, `CONTACT_SEND_ACKNOWLEDGEMENT=true`.
5. Redéployez, puis envoyez une demande de test depuis `/contact`.

Fonctionnement :
- validation côté navigateur et côté serveur (le serveur fait foi) ;
- pièce jointe facultative : 1 fichier, 4 Mo maximum, PDF / DOCX / JPG / PNG / WebP, contrôlé par sa signature binaire réelle ;
- anti-spam : champ piège invisible, délai minimal de remplissage, vérification de l'origine, limitation à 8 envois par IP et par 10 minutes (mémoire par instance) ;
- le message de succès, avec un numéro de référence, ne s'affiche **que si Resend a accepté l'e-mail**. En cas d'échec ou si le service n'est pas configuré, un message d'erreur explicite s'affiche.

Liens de préremplissage utilisables partout (réseaux sociaux, e-mails…) :
`/contact?type=commande&produit=cv-signature`, `/contact?type=devis`, `/contact?type=information&produit=planificateur-budget`.

**Anti-spam renforcé (si besoin)** : en cas de spam persistant, ajouter Cloudflare Turnstile (gratuit) ou un rate limit partagé (Upstash Redis). Ce n'est pas installé par défaut pour ne pas ajouter de dépendance inutile.

## 8. Mesure d'audience

Désactivée par défaut : **aucun traceur n'est chargé**.

Pour l'activer avec Plausible (outil européen sans cookie, payant) :
1. Créez le site dans Plausible.
2. Ajoutez `NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible` et `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=votre-domaine.fr` dans Vercel, puis redéployez.

Un bandeau de consentement apparaît alors ; le script n'est chargé qu'après acceptation, et le lien « Gérer les cookies » en pied de page permet de retirer l'accord aussi simplement. La CSP autorise automatiquement le domaine du script.

Événements envoyés (sans aucune donnée personnelle) : `product_view`, `order_click`, `marketplace_click`, `form_submit`, `notify_click`. Dans Plausible, déclarez-les comme *Goals* (type *Custom event*) pour les suivre.

Autres solutions compatibles : Umami ou Matomo (auto-hébergeables). Il suffit d'adapter `src/lib/analytics.ts` et `src/components/consent/ConsentManager.tsx`. Google Analytics est déconseillé (consentement obligatoire, transferts hors UE).

## 9. Déployer sur Vercel

1. Créez un compte sur [vercel.com](https://vercel.com) avec votre compte GitHub.
2. *Add New → Project* → importez le dépôt `Maison-avenue`. Vercel détecte Next.js : laissez les réglages par défaut.
3. Avant le premier déploiement, ajoutez les variables d'environnement (voir `ENVIRONMENT.md`).
4. *Deploy*. Le site est accessible sur une adresse `*.vercel.app`.
5. **Domaine** : *Settings → Domains* → ajoutez votre domaine et suivez les instructions DNS. Mettez ensuite `NEXT_PUBLIC_SITE_URL` à jour et redéployez.
6. Déclarez le site dans [Google Search Console](https://search.google.com/search-console) et soumettez `https://votre-domaine/sitemap.xml`.

Les déploiements de prévisualisation (branches autres que la production) ne sont pas indexés par les moteurs de recherche (`robots.txt` automatique).

## 10. Mettre à jour le site

- **Contenu** : modifiez les fichiers de `src/content/` ou `src/config/`, puis poussez sur GitHub. Vercel redéploie automatiquement. Vous pouvez éditer directement sur github.com (crayon « Edit this file »).
- **Vérifier avant de publier** : `npm run lint && npm test && npm run build`.
- **Dépendances** : `npm outdated` pour voir les mises à jour, `npm update` pour les mises à jour mineures, `npm audit` pour les vulnérabilités. Testez toujours avec `npm run build` avant de pousser.

## Architecture

```
src/
├── app/                  Pages (App Router) et route API
│   ├── api/contact/      Envoi du formulaire (serveur)
│   ├── boutique/[slug]/  Fiches produits générées depuis le catalogue
│   ├── sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg
│   └── …                 Une page par dossier
├── components/
│   ├── layout/           Header, Footer, Logo
│   ├── ui/               Boutons, sections, badges, fil d'Ariane, visuels
│   ├── sections/         Blocs réutilisables (FAQ, étapes, CTA, portfolio…)
│   ├── shop/             Cartes produits, filtres, boutons d'achat
│   ├── forms/            Formulaire de contact
│   ├── consent/          Bandeau et gestion du consentement
│   ├── legal/            Gabarit et champs « À compléter » des pages légales
│   └── mockups/          Maquettes SVG originales
├── config/               Marque, navigation, commerce, analytics
├── content/              Catalogue, FAQ, portfolio, informations légales
└── lib/                  Validation, e-mail, anti-spam, SEO, analytics
```

Choix techniques :
- Pages statiques pré-générées (rapides, sans serveur) ; seule `/api/contact` s'exécute côté serveur.
- Polices auto-hébergées par `next/font` : aucune requête vers Google côté visiteur.
- Maquettes en SVG : légères, nettes à toutes les tailles, sans droits tiers.
- En-têtes de sécurité (CSP, HSTS, X-Frame-Options…) dans `next.config.ts`.
