import { randomBytes } from "node:crypto";
import { contactSchema, flattenErrors, requestTypes, budgetRanges, type FieldErrors } from "@/lib/contact-schema";
import { checkAttachment, type CheckedAttachment } from "@/lib/attachment";
import { escapeHtml, mailConfig, sendMail } from "@/lib/mailer";
import { rateLimit } from "@/lib/rate-limit";
import { getProduct } from "@/content/products";
import { site } from "@/config/site";

/**
 * POST /api/contact
 * Reçoit le formulaire, le valide, et l'envoie par e-mail au studio.
 * Ne répond « ok » QUE si l'e-mail a été accepté par le service d'envoi.
 */

const MIN_FILL_MS = 3000; // un humain met plus de 3 s à remplir le formulaire
const MAX_BODY_BYTES = 4.5 * 1024 * 1024;

type ApiResponse =
  | { ok: true; reference: string; acknowledgementSent: boolean }
  | { ok: false; error: string; fieldErrors?: FieldErrors };

function json(body: ApiResponse, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function reference(): string {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `MA-${ymd}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return json({ ok: false, error: "Requête refusée." }, 403);
  }

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "Envoi trop volumineux (4 Mo maximum pour la pièce jointe)." }, 413);
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (!rateLimit(ip)) {
    return json({ ok: false, error: "Trop de demandes envoyées. Merci de réessayer dans quelques minutes." }, 429);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: "Formulaire illisible. Merci de réessayer." }, 400);
  }

  // Anti-spam : champ piège invisible + délai minimal de remplissage.
  const honeypot = String(form.get("website") ?? "");
  const startedAt = Number(form.get("startedAt") ?? 0);
  if (honeypot) {
    return json({ ok: false, error: "Votre demande n'a pas pu être envoyée." }, 400);
  }
  if (!startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return json({ ok: false, error: "Envoi trop rapide. Merci de vérifier vos informations puis de réessayer." }, 400);
  }

  const parsed = contactSchema.safeParse({
    lastName: form.get("lastName") ?? "",
    firstName: form.get("firstName") ?? "",
    email: form.get("email") ?? "",
    requestType: form.get("requestType") ?? "",
    product: form.get("product") ?? "",
    subject: form.get("subject") ?? "",
    budget: form.get("budget") ?? "",
    message: form.get("message") ?? "",
    consent: form.get("consent") ?? "",
  });
  if (!parsed.success) {
    return json({ ok: false, error: "Certains champs sont à corriger.", fieldErrors: flattenErrors(parsed.error) }, 422);
  }
  const data = parsed.data;

  // Produit : seul un produit existant du catalogue est accepté.
  const product = data.product ? getProduct(data.product) : undefined;
  if (data.product && !product) {
    return json({ ok: false, error: "Certains champs sont à corriger.", fieldErrors: { product: "Produit inconnu." } }, 422);
  }

  let attachment: CheckedAttachment | undefined;
  const file = form.get("attachment");
  if (file instanceof File && file.size > 0) {
    const checked = await checkAttachment(file);
    if (!checked.ok) {
      return json({ ok: false, error: "Certains champs sont à corriger.", fieldErrors: { attachment: checked.error } }, 422);
    }
    attachment = checked.value;
  }

  const cfg = mailConfig();
  if (!cfg.configured) {
    console.error("[contact] Formulaire non configuré : RESEND_API_KEY, CONTACT_TO_EMAIL ou CONTACT_FROM_EMAIL manquant.");
    return json(
      {
        ok: false,
        error: site.publicEmail
          ? `L'envoi en ligne est momentanément indisponible. Votre message n'a pas été transmis : écrivez-nous directement à ${site.publicEmail}.`
          : "L'envoi en ligne est momentanément indisponible. Votre message n'a pas été transmis : merci de réessayer un peu plus tard.",
      },
      503,
    );
  }

  const ref = reference();
  const typeLabel = requestTypes.find((r) => r.value === data.requestType)?.label ?? data.requestType;
  const budgetLabel = budgetRanges.find((b) => b.value === data.budget)?.label ?? "Non précisé";
  const productLabel = product ? `${product.name} (${product.price} €)` : "Non précisé";

  const rows: [string, string][] = [
    ["Référence", ref],
    ["Type de demande", typeLabel],
    ["Produit / prestation", productLabel],
    ...(data.subject ? ([["Sujet", data.subject]] as [string, string][]) : []),
    ["Budget indicatif", budgetLabel],
    ["Nom", `${data.firstName} ${data.lastName}`],
    ["E-mail", data.email],
    ["Pièce jointe", attachment ? attachment.filename : "Aucune"],
  ];

  const text = `${rows.map(([k, v]) => `${k} : ${v}`).join("\n")}\n\nMessage :\n${data.message}\n\n— Consentement au traitement des données : oui`;
  const html = `
    <div style="font-family:Arial,sans-serif;color:#1D2D40;max-width:620px">
      <h2 style="font-family:Georgia,serif;font-weight:normal">Nouvelle demande · ${escapeHtml(typeLabel)}</h2>
      <table style="border-collapse:collapse;width:100%;font-size:14px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 12px 6px 0;color:#675D51;white-space:nowrap;vertical-align:top">${escapeHtml(k)}</td><td style="padding:6px 0">${escapeHtml(v)}</td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="font-family:Georgia,serif;font-weight:normal;margin-top:24px">Message</h3>
      <p style="white-space:pre-wrap;font-size:14px;line-height:1.6">${escapeHtml(data.message)}</p>
      <p style="font-size:12px;color:#675D51">Consentement au traitement des données : oui</p>
    </div>`;

  const sent = await sendMail({
    to: cfg.to,
    subject: `[${site.name}] ${typeLabel}${product ? ` · ${product.name}` : ""} · ${ref}`,
    text,
    html,
    replyTo: data.email,
    attachments: attachment ? [attachment] : undefined,
  });

  if (!sent.ok) {
    return json(
      {
        ok: false,
        error: "Votre message n'a pas pu être envoyé en raison d'un problème technique. Merci de réessayer dans quelques instants.",
      },
      502,
    );
  }

  // Accusé de réception au demandeur (facultatif, nécessite un domaine vérifié chez Resend).
  let acknowledgementSent = false;
  if (cfg.sendAcknowledgement) {
    const ack = await sendMail({
      to: [data.email],
      subject: `${site.name} · Nous avons bien reçu votre demande (${ref})`,
      text: `Bonjour ${data.firstName},\n\nNous avons bien reçu votre demande « ${typeLabel} »${product ? ` concernant ${product.name}` : ""}.\nRéférence : ${ref}\n\nLe studio revient vers vous sous ${site.responseTimeBusinessDays} jours ouvrés. Aucun paiement n'est demandé à ce stade.\n\n${site.name}\n${site.tagline}`,
      html: `<div style="font-family:Arial,sans-serif;color:#1D2D40;max-width:560px;line-height:1.6;font-size:15px">
        <p>Bonjour ${escapeHtml(data.firstName)},</p>
        <p>Nous avons bien reçu votre demande « ${escapeHtml(typeLabel)} »${product ? ` concernant <strong>${escapeHtml(product.name)}</strong>` : ""}.</p>
        <p>Référence : <strong>${ref}</strong></p>
        <p>Le studio revient vers vous sous ${site.responseTimeBusinessDays} jours ouvrés. Aucun paiement n'est demandé à ce stade.</p>
        <p style="margin-top:28px;font-family:Georgia,serif">${site.name}<br><em>${escapeHtml(site.tagline)}</em></p>
      </div>`,
    });
    acknowledgementSent = ack.ok;
  }

  return json({ ok: true, reference: ref, acknowledgementSent }, 200);
}
