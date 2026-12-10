# Stratégie SEO — MAISON AVENUE

## Principe

Une page = une intention de recherche. Les expressions visées correspondent à des pages réellement proposées ; pas de bourrage de mots-clés, des textes écrits pour les visiteurs.

| Intention / expressions | Page cible |
|---|---|
| studio créatif, création de documents professionnels, design de supports commerciaux | `/` (accueil) |
| supports de communication pour entreprises, plaquette commerciale, présentation professionnelle | `/professionnels`, `/boutique/pack-identite-pro` |
| visuels réseaux sociaux, pack publications Instagram | `/boutique/pack-reseaux-sociaux` |
| création de menu de restaurant, design de carte | `/boutique/pack-menu-restaurant` |
| création de CV, CV professionnel, refaire son CV | `/particuliers`, `/boutique/cv-signature` |
| CV et lettre de motivation, suivi de candidatures | `/boutique/pack-carriere` |
| templates professionnels, modèle de business plan, tableau de suivi des ventes | `/produits-numeriques`, fiches correspondantes |
| planners numériques, budget planner, planner imprimable | `/produits-numeriques`, `/boutique/planificateur-budget`, `/boutique/agenda-personnel` |
| questions avant achat (délais, formats, remboursement) | `/faq` |

## Mis en place

- Titre (≤ ~60 caractères utiles) et meta description uniques par page, dans chaque `page.tsx` via `pageMetadata()` (`src/lib/seo.ts`) ; pour les produits, champ `seo` du catalogue.
- URL propres en français, canonical sur chaque page (les variantes filtrées `?categorie=` pointent vers `/boutique`).
- Un seul H1 par page, hiérarchie H2/H3 cohérente.
- Textes alternatifs sur toutes les maquettes et images.
- `sitemap.xml` généré à partir du catalogue, `robots.txt` (prévisualisations Vercel exclues).
- Open Graph + Twitter Card + image de partage générée.
- Données structurées : `Organization`, `WebSite`, `BreadcrumbList`, `Service` + `Offer` (prestations), `Product` (offre déclarée uniquement si le produit est réellement en vente), `FAQPage`.
- Maillage interne : univers ↔ fiches ↔ portfolio ↔ FAQ ↔ contact, produits « Dans le même esprit ».
- Performance : pages statiques, polices auto-hébergées, aucune image lourde (LCP < 1 s en local).

## Recommandations après le lancement

1. Search Console : soumettre le sitemap, surveiller les requêtes réelles et ajuster titres/descriptions.
2. Remplacer les maquettes par de vraies photos de créations (avec `alt` descriptif).
3. Ajouter de vrais projets au portfolio (avec accord des clients) : contenu unique et rassurant.
4. Créer une fiche Google Business Profile si vous avez une zone d'intervention locale.
5. Éventuellement, un journal (guides : « Comment structurer son CV », « Que mettre sur un menu ») — uniquement si vous pouvez l'alimenter régulièrement.
6. Ne jamais ajouter d'avis dans les données structurées tant qu'ils ne proviennent pas de clients réels et vérifiables.
