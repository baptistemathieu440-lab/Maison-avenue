/**
 * FAQ — les réponses doivent refléter vos processus réels.
 * Toute modification de fonctionnement (paiement, délais, livraison)
 * doit être répercutée ici et dans les CGV.
 */
import { commerce } from "@/config/commerce";
import { site } from "@/config/site";

export type FaqItem = { question: string; answer: string };

const paymentLine = commerce.paymentMethods.length
  ? `Moyens de paiement acceptés : ${commerce.paymentMethods.join(", ")}.`
  : "Les moyens de paiement sont précisés dans votre devis.";

export const faq: FaqItem[] = [
  {
    question: "Comment commander une prestation ?",
    answer: `Depuis la fiche de la prestation, cliquez sur « Commander cette prestation ». Le formulaire s'ouvre avec la prestation présélectionnée : décrivez votre besoin et, si vous le souhaitez, joignez un document. Le studio vous répond avec un devis ou une confirmation détaillée. ${commerce.paymentTiming} ${paymentLine}`,
  },
  {
    question: "Comment transmettre mes informations ?",
    answer:
      "Une première pièce jointe peut être envoyée avec le formulaire (PDF, Word, JPG, PNG ou WebP, 4 Mo maximum). Les éléments complémentaires (textes, logo, photos) sont ensuite échangés par e-mail. Seules les informations utiles à la réalisation sont demandées.",
  },
  {
    question: "Quels sont les délais de réalisation ?",
    answer: `Chaque fiche indique un délai indicatif, de 3 à 10 jours ouvrés selon la prestation. ${commerce.leadTimeStart}`,
  },
  {
    question: "Est-il possible de demander des modifications ?",
    answer:
      "Oui. Une série de corrections est incluse dans chaque prestation personnalisée, sauf mention différente sur la fiche. Elle consiste à regrouper vos retours en une seule fois. Des corrections supplémentaires peuvent être réalisées sur devis.",
  },
  {
    question: "Quels formats sont livrés ?",
    answer:
      "Les formats sont précisés sur chaque fiche : PDF pour l'écran et l'impression, PNG ou JPG pour les visuels, et formats modifiables (Word, Google Docs, Google Sheets, Excel) lorsque c'est indiqué. Les fichiers sources ne sont pas inclus par défaut.",
  },
  {
    question: "Comment acheter un produit numérique ?",
    answer:
      "Sur la fiche du produit, le bouton « Acheter » vous redirige vers la plateforme de vente du studio (Etsy, Payhip ou Gumroad selon le produit), qui gère le paiement et la livraison du fichier. Lorsqu'un produit est indiqué « En préparation », il n'est pas encore en vente : vous pouvez demander à être prévenu de sa sortie.",
  },
  {
    question: "Les produits numériques sont-ils personnalisables ?",
    answer:
      "Les produits numériques sont des modèles standards. Ceux livrés en format modifiable (document ou tableur) peuvent être adaptés par vous. Pour une version entièrement personnalisée, une prestation sur mesure peut vous être proposée via le formulaire de contact.",
  },
  {
    question: "Puis-je utiliser les créations à des fins commerciales ?",
    answer:
      "Les créations réalisées sur mesure pour votre activité peuvent être utilisées pour votre communication, dans les conditions décrites sur la page Licences d'utilisation. Les produits numériques sont destinés à votre usage personnel ou à votre propre activité, selon la fiche : leur revente ou redistribution est interdite.",
  },
  {
    question: "Quelles sont les conditions de remboursement ?",
    answer:
      "Elles dépendent du type d'achat et sont détaillées dans les conditions générales de vente, notamment pour le droit de rétractation. Pour les prestations sur mesure, le travail déjà réalisé peut rester dû si vous avez demandé un démarrage avant la fin du délai de rétractation. Pour les produits numériques, le droit de rétractation peut ne plus s'appliquer après le téléchargement, si vous y avez expressément consenti au moment de l'achat.",
  },
  {
    question: "Je ne sais pas quelle offre choisir. Que faire ?",
    answer:
      "Utilisez le guide « Trouver mon offre » : trois questions suffisent pour vous orienter vers l'offre la plus adaptée. Vous pouvez aussi mettre plusieurs offres de côté avec le cœur (« Ma sélection ») et demander un devis pour l'ensemble en une seule fois.",
  },
  {
    question: "Comment contacter le studio ?",
    answer: `Par le formulaire de la page Contact, en choisissant le type de demande qui correspond. Le studio s'efforce de répondre sous ${site.responseTimeBusinessDays} jours ouvrés.`,
  },
];
