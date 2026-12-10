/**
 * Tests du catalogue : lancer avec `npm test`.
 * Vérifie notamment qu'aucun produit numérique ne peut afficher
 * un bouton d'achat sans lien réel et fichiers prêts.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  bundleSeparatePrice,
  getProduct,
  isValidPurchaseLink,
  products,
  purchaseState,
  type DigitalProduct,
} from "../src/content/products.ts";

test("les slugs sont uniques et au bon format", () => {
  const slugs = products.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const s of slugs) assert.match(s, /^[a-z0-9]+(-[a-z0-9]+)*$/);
});

test("chaque produit a un prix positif et une fiche complète", () => {
  for (const p of products) {
    assert.ok(p.price > 0, p.slug);
    assert.ok(p.includes.length > 0, `${p.slug} : contenu inclus`);
    assert.ok(p.formats.length > 0, `${p.slug} : formats`);
    assert.ok(p.seo.title && p.seo.description, `${p.slug} : SEO`);
    if (p.kind === "service") {
      assert.ok(p.leadTime, `${p.slug} : délai`);
      assert.ok(p.revisions >= 1, `${p.slug} : corrections`);
    }
  }
});

test("les liens d'achat sont validés par plateforme", () => {
  assert.equal(isValidPurchaseLink({ platform: "payhip", url: "https://payhip.com/b/AbCd" }), true);
  assert.equal(isValidPurchaseLink({ platform: "gumroad", url: "https://studio.gumroad.com/l/x" }), true);
  assert.equal(isValidPurchaseLink({ platform: "etsy", url: "https://www.etsy.com/listing/1" }), true);
  assert.equal(isValidPurchaseLink({ platform: "etsy", url: "http://www.etsy.com/listing/1" }), false);
  assert.equal(isValidPurchaseLink({ platform: "payhip", url: "https://payhip.com.evil.com/b/x" }), false);
  assert.equal(isValidPurchaseLink({ platform: "gumroad", url: "https://example.com" }), false);
  assert.equal(isValidPurchaseLink(null), false);
});

test("un produit numérique n'est achetable que s'il est prêt ET a un lien valide", () => {
  const base = getProduct("planificateur-budget") as DigitalProduct;
  const link = { platform: "payhip" as const, url: "https://payhip.com/b/AbCd" };
  assert.equal(purchaseState({ ...base, ready: false, purchase: null }).type, "coming-soon");
  assert.equal(purchaseState({ ...base, ready: false, purchase: link }).type, "coming-soon");
  assert.equal(purchaseState({ ...base, ready: true, purchase: null }).type, "coming-soon");
  assert.equal(purchaseState({ ...base, ready: true, purchase: link }).type, "buy");
});

test("les prestations mènent au formulaire de commande", () => {
  for (const p of products.filter((p) => p.kind === "service")) assert.equal(purchaseState(p).type, "order");
});

test("les bundles référencent des produits existants", () => {
  for (const p of products) {
    if (p.kind === "digital" && p.bundleOf) {
      const sum = bundleSeparatePrice(p);
      assert.ok(sum !== null, `${p.slug} : produits inclus introuvables`);
    }
  }
});

test("chaque offre précise à qui elle s'adresse, et chaque prestation son déroulé", () => {
  for (const p of products) {
    assert.ok(p.idealFor.length > 0, `${p.slug} : « Idéal pour » vide`);
    for (const f of p.faq) assert.ok(f.question && f.answer, `${p.slug} : question de FAQ incomplète`);
    if (p.kind === "service") assert.ok(p.steps.length >= 3, `${p.slug} : déroulé incomplet`);
  }
});
