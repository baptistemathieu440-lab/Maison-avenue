"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Loader2, Paperclip } from "lucide-react";
import {
  ATTACHMENT_ACCEPT,
  ATTACHMENT_EXTENSIONS,
  ATTACHMENT_MAX_BYTES,
  budgetRanges,
  contactSchema,
  extensionOf,
  flattenErrors,
  requestTypes,
  type FieldErrors,
} from "@/lib/contact-schema";
import { buttonClasses } from "@/components/ui/Button";
import { track } from "@/lib/analytics";

export type ContactDefaults = { requestType?: string; product?: string; subject?: string; message?: string };
export type ProductOption = { slug: string; name: string; group: string };

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "success"; reference: string; acknowledgementSent: boolean }
  | { state: "error"; message: string };

const inputBase =
  "mt-2 block w-full rounded-none border bg-white px-4 py-3 text-base text-night placeholder:text-taupe/80 transition-colors focus:border-night focus:outline-none focus-visible:outline-2 focus-visible:outline-slate";

function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-night">
        {label}
        {required ? (
          <span className="text-error" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-taupe-deep"> (facultatif)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-taupe-deep">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ defaults, products }: { defaults: ContactDefaults; products: ProductOption[] }) {
  const formRef = useRef<HTMLFormElement>(null);
  // Heure d'affichage du formulaire (anti-spam : délai minimal), mesurée dans le navigateur.
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [fileName, setFileName] = useState("");

  const validType = requestTypes.some((r) => r.value === defaults.requestType) ? defaults.requestType : "";
  const validProduct = products.some((p) => p.slug === defaults.product) ? defaults.product : "";

  const describedBy = (id: keyof FieldErrors, hint = false) =>
    errors[id] ? `${id}-error` : hint ? `${id}-hint` : undefined;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.state === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("startedAt", String(startedAt.current));

    // Validation immédiate dans le navigateur (le serveur revérifie tout).
    const parsed = contactSchema.safeParse(Object.fromEntries([...data.entries()].filter(([, v]) => typeof v === "string")));
    const nextErrors: FieldErrors = parsed.success ? {} : flattenErrors(parsed.error);
    const file = data.get("attachment");
    if (file instanceof File && file.size > 0) {
      if (file.size > ATTACHMENT_MAX_BYTES) nextErrors.attachment = "Le fichier joint dépasse 4 Mo.";
      else if (!(ATTACHMENT_EXTENSIONS as readonly string[]).includes(extensionOf(file.name)))
        nextErrors.attachment = "Format non accepté (PDF, Word .docx, JPG, PNG ou WebP).";
    } else {
      data.delete("attachment");
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus({ state: "error", message: "Certains champs sont à corriger." });
      const first = Object.keys(nextErrors)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", body: data });
      const body = (await res.json().catch(() => null)) as
        | { ok: true; reference: string; acknowledgementSent: boolean }
        | { ok: false; error: string; fieldErrors?: FieldErrors }
        | null;

      if (res.ok && body?.ok) {
        track({ name: "form_submit", props: { request_type: String(data.get("requestType")) } });
        const top = (formRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY - 120;
        setStatus({ state: "success", reference: body.reference, acknowledgementSent: body.acknowledgementSent });
        form.reset();
        setFileName("");
        window.scrollTo({ top, behavior: "smooth" });
        return;
      }
      if (body && !body.ok) {
        setErrors(body.fieldErrors ?? {});
        setStatus({ state: "error", message: body.error });
        return;
      }
      setStatus({ state: "error", message: "Votre message n'a pas pu être envoyé. Merci de réessayer." });
    } catch {
      setStatus({
        state: "error",
        message: "Connexion impossible : votre message n'a pas été envoyé. Vérifiez votre connexion puis réessayez.",
      });
    }
  }

  if (status.state === "success") {
    return (
      <div role="status" tabIndex={-1} className="bg-white p-8 md:p-12">
        <CheckCircle2 size={36} strokeWidth={1.4} className="text-success" aria-hidden="true" />
        <h2 className="mt-5 text-4xl">Votre demande a bien été envoyée.</h2>
        <p className="mt-4 leading-relaxed text-taupe-deep">
          Référence : <strong className="text-night">{status.reference}</strong>. Conservez-la pour tout échange.
        </p>
        <p className="mt-3 leading-relaxed text-taupe-deep">
          {status.acknowledgementSent
            ? "Un e-mail de confirmation vient de vous être adressé. "
            : ""}
          Le studio revient vers vous par e-mail. Aucun paiement n&apos;est demandé à ce stade : vous recevrez d&apos;abord
          une confirmation du contenu, du délai et du prix.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/boutique" className={buttonClasses("primary")}>
            Retour à la boutique
          </Link>
          <button type="button" onClick={() => setStatus({ state: "idle" })} className={buttonClasses("secondary")}>
            Envoyer une autre demande
          </button>
        </div>
      </div>
    );
  }

  const groups = [...new Set(products.map((p) => p.group))];

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="bg-white p-6 md:p-10" aria-describedby="form-required-note">
      <p id="form-required-note" className="mb-8 text-xs text-taupe-deep">
        Les champs marqués d&apos;un <span className="text-error">*</span> sont obligatoires.
      </p>

      {/* Champ piège anti-spam : invisible pour les humains. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="subject" value={defaults.subject ?? ""} />

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="lastName" label="Nom" required error={errors.lastName}>
          <input
            id="lastName"
            name="lastName"
            autoComplete="family-name"
            required
            maxLength={80}
            aria-invalid={Boolean(errors.lastName)}
            aria-describedby={describedBy("lastName")}
            className={`${inputBase} ${errors.lastName ? "border-error" : "border-line"}`}
          />
        </Field>
        <Field id="firstName" label="Prénom" required error={errors.firstName}>
          <input
            id="firstName"
            name="firstName"
            autoComplete="given-name"
            required
            maxLength={80}
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={describedBy("firstName")}
            className={`${inputBase} ${errors.firstName ? "border-error" : "border-line"}`}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field id="email" label="Adresse e-mail" required error={errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              maxLength={160}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={describedBy("email")}
              className={`${inputBase} ${errors.email ? "border-error" : "border-line"}`}
            />
          </Field>
        </div>
        <Field id="requestType" label="Type de demande" required error={errors.requestType}>
          <select
            id="requestType"
            name="requestType"
            required
            defaultValue={validType}
            aria-invalid={Boolean(errors.requestType)}
            aria-describedby={describedBy("requestType")}
            className={`${inputBase} ${errors.requestType ? "border-error" : "border-line"}`}
          >
            <option value="" disabled>
              Choisir…
            </option>
            {requestTypes.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id="product" label="Produit ou prestation" error={errors.product}>
          <select
            id="product"
            name="product"
            defaultValue={validProduct}
            aria-invalid={Boolean(errors.product)}
            aria-describedby={describedBy("product")}
            className={`${inputBase} ${errors.product ? "border-error" : "border-line"}`}
          >
            <option value="">Non défini / autre</option>
            {groups.map((g) => (
              <optgroup key={g} label={g}>
                {products
                  .filter((p) => p.group === g)
                  .map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id="budget" label="Budget indicatif" error={errors.budget}>
            <select id="budget" name="budget" defaultValue="" className={`${inputBase} border-line`}>
              {budgetRanges.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field
            id="message"
            label="Description du besoin"
            required
            error={errors.message}
            hint="Contexte, contenu à intégrer, délai souhaité, exemples qui vous plaisent… (20 caractères minimum)"
          >
            <textarea
              id="message"
              name="message"
              required
              rows={7}
              minLength={20}
              maxLength={5000}
              defaultValue={defaults.message}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={describedBy("message", true)}
              className={`${inputBase} resize-y ${errors.message ? "border-error" : "border-line"}`}
            />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field
            id="attachment"
            label="Pièce jointe"
            error={errors.attachment}
            hint="Un fichier, 4 Mo maximum : PDF, Word (.docx), JPG, PNG ou WebP."
          >
            <label
              htmlFor="attachment"
              className={`mt-2 flex min-h-12 cursor-pointer items-center gap-3 border border-dashed px-4 py-3 text-sm transition-colors hover:border-night has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-slate ${
                errors.attachment ? "border-error" : "border-taupe/60"
              }`}
            >
              <Paperclip size={16} aria-hidden="true" className="text-taupe-deep" />
              <span className={fileName ? "text-night" : "text-taupe-deep"}>{fileName || "Choisir un fichier"}</span>
              <input
                id="attachment"
                name="attachment"
                type="file"
                accept={ATTACHMENT_ACCEPT}
                aria-describedby={describedBy("attachment", true)}
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
                className="sr-only"
              />
            </label>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <div className="flex gap-3">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              required
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={describedBy("consent")}
              className="mt-1 h-5 w-5 shrink-0 accent-night"
            />
            <label htmlFor="consent" className="text-sm leading-relaxed text-night">
              J&apos;accepte que les informations saisies soient utilisées pour traiter ma demande et me recontacter.
              Elles ne sont ni revendues ni utilisées à des fins publicitaires. En savoir plus :{" "}
              <Link href="/confidentialite" className="underline underline-offset-4">
                politique de confidentialité
              </Link>
              .<span className="text-error" aria-hidden="true"> *</span>
            </label>
          </div>
          {errors.consent && (
            <p id="consent-error" className="mt-1.5 text-sm text-error">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div aria-live="assertive" className="min-h-6 text-sm">
          {status.state === "error" && <p className="text-error">{status.message}</p>}
        </div>
        <button type="submit" disabled={status.state === "sending"} className={buttonClasses("primary", "sm:min-w-56")}>
          {status.state === "sending" ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              Envoi en cours…
            </>
          ) : (
            "Envoyer ma demande"
          )}
        </button>
      </div>
    </form>
  );
}
