# LAUNCH_CHECKLIST — MAISON AVENUE

> **Statut actuel : le site n'est PAS prêt au lancement commercial.**
> Le code est terminé et testé, mais les éléments des sections B et C doivent être complétés et validés avant d'accepter des commandes.

---

## A. Déjà opérationnel (construit et testé)

Tests exécutés le 10/12/2026 sur le build de production.

| Élément | Vérification effectuée |
|---|---|
| Build de production | `npm run build` : OK, 32 routes générées, pages statiques |
| TypeScript | `npm run typecheck` : 0 erreur |
| Lint | `npm run lint` (ESLint, règles Next.js) : 0 erreur |
| Tests du catalogue | `npm test` : 6/6 (slugs, fiches complètes, liens d'achat, disponibilité, bundles) |
| Navigation | 46 URL internes explorées automatiquement : 0 lien cassé |
| 14 pages + 10 fiches produits | Accueil, Boutique, Business, Personal, Produits numériques, Portfolio, À propos, FAQ, Contact, Mentions légales, CGV, Licences, Confidentialité, Cookies, page 404 |
| Filtres boutique | Catégories, type d'offre, tri par prix, liens partageables (`/boutique?categorie=personal`) : testés |
| Fiches produits | Prix, présentation, objectif, contenu, formats, délai, corrections, à fournir, non compris, suppléments, conditions |
| Boutons de commande | Prestations → formulaire prérempli (type + produit) : testé |
| Produits numériques | Bouton « Acheter » masqué tant que `ready` + lien valide ne sont pas réunis ; « Être prévenu » à la place : testé |
| Formulaire de contact | Validation navigateur + serveur, erreurs par champ, focus sur le 1er champ en erreur : testé |
| Envoi d'e-mail | Testé avec un service Resend simulé : succès (e-mail studio + accusé client + pièce jointe), échec fournisseur → message d'erreur, pas de succès affiché |
| Formulaire non configuré | Renvoie une erreur explicite (503), jamais de faux succès : testé |
| Anti-spam / sécurité | Champ piège, délai minimal, contrôle d'origine (403), limitation de débit (429), pièce jointe falsifiée refusée : testés |
| Responsive | 16 pages capturées en 390 px et 1440 px : 0 débordement horizontal ; menu mobile (ouverture, Échap, navigation) testé |
| Accessibilité | axe-core (WCAG 2 A/AA + bonnes pratiques) sur 46 pages : 0 violation. Lighthouse accessibilité : 100 |
| Performance | Lighthouse (local) : accueil 93, fiche produit 93, contact 100 ; LCP < 1 s, CLS 0 |
| SEO technique | Titres et descriptions uniques, 1 seul H1 par page, canonical, Open Graph + image, sitemap.xml, robots.txt, données structurées (Organization, WebSite, BreadcrumbList, Service, Product, FAQPage). Lighthouse SEO : 100 |
| Sécurité | En-têtes CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy vérifiés ; clés uniquement côté serveur ; `npm audit` : 0 vulnérabilité |
| Consentement | Aucun traceur par défaut ; bandeau + retrait prêts si l'analytics est activé |

Limites connues des tests :
- L'envoi réel d'un e-mail via Resend n'a **pas** pu être testé (pas de clé API) : à faire après configuration (voir B).
- Les scores Lighthouse ont été mesurés en local ; à remesurer sur l'URL de production.
- Tests visuels réalisés sous Chromium ; à vérifier aussi sur Safari iOS et un Android réel.

## B. Configuration nécessaire (vos informations et vos comptes)

### Entreprise et contact
- ☐ Informations légales complètes (`src/content/legal.ts`) — voir `LEGAL_CHECKLIST.md`.
- ☐ Adresse e-mail professionnelle du studio.
- ☐ E-mail public à afficher, ou laisser `null` (`src/config/site.ts` → `publicEmail`).
- ☐ Comptes réseaux sociaux existants à afficher (`src/config/site.ts` → `socials`).
- ☐ Délai de réponse annoncé (actuellement 2 jours ouvrés) confirmé.

### Formulaire (indispensable)
- ☐ Compte Resend créé, domaine vérifié, clé API générée.
- ☐ Variables `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (+ `CONTACT_SEND_ACKNOWLEDGEMENT`) ajoutées dans Vercel.
- ☐ Test réel : envoyer une demande avec pièce jointe, vérifier la réception (et l'accusé de réception), vérifier les spams.

### Paiement et ventes
- ☐ Moyens de paiement des prestations choisis et configurés (virement, lien de paiement…) puis renseignés dans `src/config/commerce.ts`.
- ☐ Modèle de devis / confirmation de commande préparé (avec la case de demande de démarrage anticipé, voir LEGAL_CHECKLIST).
- ☐ Modèle de facture conforme.
- ☐ Plateforme(s) de vente choisie(s) : Etsy, Payhip et/ou Gumroad ; compte créé et vérifié.
- ☐ Pour chaque produit numérique mis en vente : fichiers créés, page produit créée sur la plateforme, lien collé dans `purchase`, `ready: true`.

### Domaine et hébergement
- ☐ Nom de domaine acheté.
- ☐ Projet Vercel créé et relié au dépôt GitHub.
- ☐ Domaine relié à Vercel, HTTPS actif.
- ☐ `NEXT_PUBLIC_SITE_URL` renseignée avec le domaine définitif.
- ☐ Enregistrements DNS e-mail (SPF, DKIM, DMARC) configurés pour la délivrabilité.

### Services facultatifs
- ☐ Mesure d'audience (Plausible) si souhaitée.
- ☐ Google Search Console : propriété validée, sitemap soumis.

## C. Validation humaine obligatoire

### Juridique
- ☐ Validation juridique des CGV, des mentions légales, de la politique de confidentialité, de la politique cookies et des licences (voir `LEGAL_CHECKLIST.md`).
- ☐ Médiateur de la consommation désigné.
- ☐ `lastUpdated` renseigné dans `src/content/legal.ts` **uniquement après validation**.

### Offre et contenus
- ☐ Prix de lancement, contenus des packs, délais indicatifs et suppléments confirmés (`src/content/products.ts`).
- ☐ Textes du site relus (ton, exactitude, orthographe).
- ☐ Réponses de la FAQ conformes à votre fonctionnement réel.
- ☐ Les engagements de la page d'accueil (« Nos engagements ») correspondent à ce que vous pratiquerez.

### Produits numériques
- ☐ Chaque produit réellement créé, testé (ouverture dans les logiciels annoncés), conforme à sa description.
- ☐ Processus d'achat testé de bout en bout sur la plateforme (paiement test, réception du fichier, e-mail de confirmation, consentement à la perte du droit de rétractation).

### Processus de commande des prestations
- ☐ Parcours complet testé : formulaire → réception → devis → paiement → réalisation → livraison.
- ☐ Méthode d'envoi des fichiers finaux choisie (e-mail, WeTransfer, Google Drive…).

### Visuels et droits
- ☐ Les maquettes SVG sont des créations originales générées pour le site : aucun droit tiers. Les remplacer progressivement par de vraies photos de vos créations.
- ☐ Droits vérifiés sur toute photo ou mockup ajouté ultérieurement (licence commerciale).
- ☐ Polices : Cormorant Garamond et Manrope sont sous licence SIL Open Font License (usage commercial autorisé) — à confirmer si vous changez de police.
- ☐ Aucun nom de client réel affiché sans accord écrit.

---

## Étapes exactes pour mettre MAISON AVENUE en ligne

1. **Fusionner** la branche du site dans la branche principale du dépôt GitHub.
2. **Vercel** : créer un compte, *Add New → Project*, importer `Maison-avenue`, déployer (réglages par défaut). Le site est visible sur `*.vercel.app` (non référencé tant que vous ne le partagez pas).
3. **Resend** : créer le compte, vérifier le domaine, créer la clé API ; ajouter les variables dans Vercel ; redéployer ; tester le formulaire.
4. **Informations légales** : compléter `src/content/legal.ts` et `src/config/commerce.ts`, faire valider les textes, renseigner `lastUpdated`.
5. **Domaine** : l'ajouter dans Vercel (*Settings → Domains*), configurer les DNS, renseigner `NEXT_PUBLIC_SITE_URL`, redéployer.
6. **Produits numériques** : créer les fichiers, les publier sur la plateforme, coller les liens, passer `ready: true`.
7. **Vérifications finales** : parcourir le site sur mobile et ordinateur, envoyer une vraie demande, faire un achat test.
8. **Search Console** : valider le domaine, soumettre le sitemap.
9. **Annoncer** le lancement.
