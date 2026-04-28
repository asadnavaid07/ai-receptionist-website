/**
 * Cloudflare Pages Function — geo redirect middleware.
 *
 * / (root)  → redirect to localised landing page  (GB→/uk, AU→/au, NZ→/nz, CA→/ca)
 * /pricing  → always enforce ?country=<geo-code> for non-US visitors,
 *             overriding any manually set param that doesn't match their country.
 *
 * US and all other countries: no redirect (default USD pricing).
 * Development (no CF header): no-op.
 */

interface Env {}

const GEO_MAP: Record<string, string> = {
  GB: '/uk',
  AU: '/au',
  NZ: '/nz',
  CA: '/ca',
};

const PRICING_COUNTRY: Record<string, string> = {
  GB: 'uk',
  AU: 'au',
  NZ: 'nz',
  CA: 'ca',
};

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, next } = context;
  const url = new URL(request.url);

  // Cloudflare sets cf.country on every request through its network.
  // Absent in local dev / direct origin hits — treat as no-op.
  const cfCountry = (request as Request & { cf?: { country?: string } }).cf?.country;
  if (!cfCountry) return next();

  // ── Root path → localised landing page ─────────────────────────────────────
  if (url.pathname === '/') {
    const targetPath = GEO_MAP[cfCountry];
    if (!targetPath) return next();

    return new Response(null, {
      status: 302,
      headers: {
        Location: new URL(targetPath, url.origin).toString(),
        'Cache-Control': 'no-store, no-cache',
      },
    });
  }

  // ── /pricing → enforce geo country, override any mismatched ?country= param ─
  if (url.pathname === '/pricing') {
    const requiredCode = PRICING_COUNTRY[cfCountry];
    if (!requiredCode) return next(); // US and unlisted countries: no enforcement

    const currentCode = url.searchParams.get('country');
    if (currentCode === requiredCode) return next(); // already correct — serve as-is

    url.searchParams.set('country', requiredCode);
    return new Response(null, {
      status: 302,
      headers: {
        Location: url.toString(),
        'Cache-Control': 'no-store, no-cache',
      },
    });
  }

  return next();
};
