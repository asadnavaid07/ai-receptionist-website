/**
 * Cloudflare Pages Function — geo redirect middleware.
 *
 * Runs at the edge before every request. On the root path (/), reads the
 * Cloudflare-injected country code and issues a one-time 302 redirect to the
 * localised landing page. A 1-year cookie (callacy_geo) is set so subsequent
 * visits skip the redirect entirely.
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

const COOKIE_NAME = 'callacy_geo';
const COOKIE_MAX_AGE = 365 * 24 * 60 * 60; // 1 year in seconds

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, next } = context;
  const url = new URL(request.url);

  // Only act on the root path — all other paths are served as-is
  if (url.pathname !== '/') return next();

  // If the geo cookie is already set the visitor has been redirected before —
  // let them through to whatever landing page they navigated to.
  const cookieHeader = request.headers.get('cookie') ?? '';
  if (cookieHeader.split(';').some((c) => c.trim().startsWith(`${COOKIE_NAME}=`))) {
    return next();
  }

  // Cloudflare sets `cf.country` on every request that passes through its network.
  // When the request comes from a non-CF origin (local dev, direct origin hit) this
  // property is absent — we treat that as a no-op so dev always sees the default page.
  const cfCountry = (request as Request & { cf?: { country?: string } }).cf?.country;
  if (!cfCountry) return next();

  const targetPath = GEO_MAP[cfCountry];
  if (!targetPath) return next(); // US and unlisted countries stay on /

  const destination = new URL(targetPath, url.origin).toString();

  return new Response(null, {
    status: 302,
    headers: {
      Location: destination,
      // HttpOnly omitted intentionally: client-side JS needs to be able to read the
      // cookie in the future if we add client-side country detection.
      'Set-Cookie': `${COOKIE_NAME}=${cfCountry}; Max-Age=${COOKIE_MAX_AGE}; Path=/; SameSite=Lax`,
      'Cache-Control': 'no-store, no-cache',
      Vary: 'Accept-Language',
    },
  });
};
