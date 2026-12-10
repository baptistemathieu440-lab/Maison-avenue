import "server-only";

/**
 * Envoi d'e-mails via l'API Resend (https://resend.com).
 * Les identifiants ne sont lus que côté serveur, jamais exposés au navigateur.
 * Voir .env.example et README → « Connecter le formulaire ».
 */

export type MailAttachment = { filename: string; content: string };

export type MailMessage = {
  to: string[];
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
  attachments?: MailAttachment[];
};

export function mailConfig() {
  const apiKey = process.env.RESEND_API_KEY;
  const to = (process.env.CONTACT_TO_EMAIL ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const from = process.env.CONTACT_FROM_EMAIL;
  return {
    apiKey,
    to,
    from,
    sendAcknowledgement: process.env.CONTACT_SEND_ACKNOWLEDGEMENT === "true",
    configured: Boolean(apiKey && to.length && from),
  };
}

export async function sendMail(message: MailMessage): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const cfg = mailConfig();
  if (!cfg.configured) return { ok: false, error: "not-configured" };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: cfg.from,
        to: message.to,
        subject: message.subject,
        text: message.text,
        html: message.html,
        ...(message.replyTo ? { reply_to: message.replyTo } : {}),
        ...(message.attachments?.length ? { attachments: message.attachments } : {}),
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) {
      // Le détail est journalisé côté serveur uniquement (sans données personnelles).
      console.error(`[contact] Resend a répondu ${res.status}`);
      return { ok: false, error: `provider-${res.status}` };
    }
    const data = (await res.json().catch(() => ({}))) as { id?: string };
    return { ok: true, id: data.id ?? "" };
  } catch (err) {
    console.error("[contact] Échec réseau vers Resend", err instanceof Error ? err.name : "unknown");
    return { ok: false, error: "network" };
  }
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
