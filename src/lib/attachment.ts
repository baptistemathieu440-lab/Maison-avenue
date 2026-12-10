import "server-only";
import { ATTACHMENT_EXTENSIONS, ATTACHMENT_MAX_BYTES, extensionOf } from "./contact-schema";

/**
 * Vérifie une pièce jointe : taille, extension ET signature binaire réelle
 * (un fichier .exe renommé en .pdf est refusé).
 */
const signatures: Record<string, (b: Uint8Array) => boolean> = {
  pdf: (b) => b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46, // %PDF
  jpg: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  jpeg: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  png: (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47,
  webp: (b) =>
    b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50,
  docx: (b) => b[0] === 0x50 && b[1] === 0x4b && b[2] === 0x03 && b[3] === 0x04, // archive ZIP (Office Open XML)
};

export type CheckedAttachment = { filename: string; content: string };

export async function checkAttachment(
  file: File,
): Promise<{ ok: true; value: CheckedAttachment } | { ok: false; error: string }> {
  if (file.size === 0) return { ok: false, error: "Le fichier joint est vide." };
  if (file.size > ATTACHMENT_MAX_BYTES) return { ok: false, error: "Le fichier joint dépasse 4 Mo." };

  const ext = extensionOf(file.name);
  if (!(ATTACHMENT_EXTENSIONS as readonly string[]).includes(ext)) {
    return { ok: false, error: "Format de fichier non accepté (PDF, Word .docx, JPG, PNG ou WebP)." };
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  if (!signatures[ext]?.(bytes)) {
    return { ok: false, error: "Le contenu du fichier ne correspond pas à son format." };
  }

  // Nom de fichier assaini : lettres, chiffres, tirets uniquement.
  const base = file.name
    .slice(0, file.name.length - ext.length - 1)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .slice(0, 60) || "piece-jointe";

  return { ok: true, value: { filename: `${base}.${ext}`, content: Buffer.from(bytes).toString("base64") } };
}
