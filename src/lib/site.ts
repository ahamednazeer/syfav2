const DEFAULT_SITE_URL = 'https://syfa-studio.vercel.app';

function normalizeOrigin(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

/**
 * Resolves the canonical public origin for metadata, sitemaps, and JSON-LD.
 * Prefers NEXT_PUBLIC_SITE_URL, then Vercel's runtime URL env vars.
 */
export function getSiteUrl(): string {
  const candidate =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL;

  if (!candidate) {
    return DEFAULT_SITE_URL;
  }

  return normalizeOrigin(candidate);
}
