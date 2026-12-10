import "server-only";

/**
 * Limitation simple du nombre d'envois par adresse IP (mémoire du serveur).
 * Sur Vercel, chaque instance a sa propre mémoire : c'est une protection
 * de premier niveau, complétée par le champ piège et le délai minimal.
 * Pour une protection renforcée, voir README → « Anti-spam ».
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

export function rateLimit(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  }
  return true;
}
