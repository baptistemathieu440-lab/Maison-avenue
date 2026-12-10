# Variables d'environnement

Aucune clé secrète n'est stockée dans le code. Les valeurs se renseignent :

- **en local** : dans un fichier `.env.local` (copie de `.env.example`, ignoré par git) ;
- **en production** : dans Vercel → *Project* → *Settings* → *Environment Variables* (cocher *Production*, et *Preview* si vous voulez tester le formulaire sur les déploiements de prévisualisation).

Après toute modification dans Vercel, **redéployez** pour que les valeurs soient prises en compte.

| Variable | Obligatoire | Secrète | Rôle | Exemple |
|---|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Oui (production) | Non | URL canonique du site : balises canonical, sitemap, Open Graph, robots.txt. Sans elle, Vercel utilise l'URL de production `*.vercel.app`. | `https://www.votre-domaine.fr` |
| `RESEND_API_KEY` | Oui, pour le formulaire | **Oui** | Clé API Resend utilisée côté serveur uniquement. | `re_xxxxxxxx` |
| `CONTACT_TO_EMAIL` | Oui, pour le formulaire | Non | Adresse(s) qui reçoivent les demandes (séparées par des virgules). | `contact@votre-domaine.fr` |
| `CONTACT_FROM_EMAIL` | Oui, pour le formulaire | Non | Expéditeur des e-mails. Doit appartenir à un domaine vérifié dans Resend. | `Maison Avenue <contact@votre-domaine.fr>` |
| `CONTACT_SEND_ACKNOWLEDGEMENT` | Non | Non | `true` pour envoyer un accusé de réception au client. Nécessite un domaine vérifié. | `true` |
| `NEXT_PUBLIC_ANALYTICS_PROVIDER` | Non | Non | Active la mesure d'audience (après consentement). Seule valeur : `plausible`. | `plausible` |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Si analytics | Non | Domaine déclaré dans Plausible. | `votre-domaine.fr` |
| `NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL` | Non | Non | Script Plausible personnalisé (instance auto-hébergée). | `https://stats.votre-domaine.fr/js/script.js` |

Variables fournies automatiquement par Vercel et utilisées par le site (rien à faire) :
`VERCEL_ENV` (empêche l'indexation des prévisualisations), `VERCEL_PROJECT_PRODUCTION_URL`.

## Comportement si une variable manque

- **Formulaire non configuré** : le formulaire s'affiche, valide les champs, mais l'envoi renvoie un message d'erreur clair (« Votre message n'a pas été transmis »). **Aucun faux message de succès n'est affiché.**
- **Analytics non configuré** : aucun script tiers, aucun bandeau de consentement, aucun lien « Gérer les cookies ».

## Sécurité

- Seules les variables préfixées `NEXT_PUBLIC_` sont visibles dans le navigateur. N'y mettez jamais de secret.
- En cas de fuite de `RESEND_API_KEY` : révoquez-la dans Resend, créez-en une nouvelle, mettez-la à jour dans Vercel, redéployez.
