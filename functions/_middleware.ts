/**
 * Cloudflare Pages Function — geo redirect middleware.
 *
 * Runs at the edge before every request to the root path (/).
 * Reads Cloudflare's injected country code and issues a 302 redirect
 * to the localised landing page on every visit.
 *
 * Redirect map:  GB → /uk  |  AU → /au  |  NZ → /nz  |  CA → /ca
 * US and all other countries: no redirect (default / landing page).
 * Development (no CF header): no-op.
 */

interface Env {}

const GEO_MAP: Record<string, string> = {
  GB: '/uk',
  AU: '/au',
  NZ: '/nz',
  CA: '/ca',
};

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, next } = context;
  const url = new URL(request.url);

  // Only act on the root path — all other paths served as-is
  if (url.pathname !== '/') return next();

  // Cloudflare sets cf.country on every request through its network.
  // Absent in local dev / direct origin hits — treat as no-op.
  const cfCountry = (request as Request & { cf?: { country?: string } }).cf?.country;
  if (!cfCountry) return next();

  const targetPath = GEO_MAP[cfCountry];
  if (!targetPath) return next(); // US and unlisted countries stay on /

  const destination = new URL(targetPath, url.origin).toString();

  return new Response(null, {
    status: 302,
    headers: {
      Location: destination,
      'Cache-Control': 'no-store, no-cache',
    },
  });
};
