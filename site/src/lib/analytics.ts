// Where the visit counter (Cloudflare Web Analytics) may load. privacy.md describes
// these rules in plain language; change that page first if you change them.
//
// Cloudflare is set to "JS Snippet installation" (manual) for disabilitywiki.org, so
// Cloudflare injects nothing by itself and this file is the only thing that decides.
// Do NOT switch the dashboard back to an automatic mode: that puts the beacon on
// every page, crisis pages included, which is how it ran until 2026-11-29.

/** Public site token (it is visible in page source by design; not a secret). */
export const CF_BEACON_TOKEN = '3e08d0e8df6841998d44ca10f42c5f74';

/**
 * Never count visits to crisis pages, in either language. Someone looking up a
 * hotline or reading about abuse should not be measured at all. Same rule as the
 * "Was this page helpful?" widget.
 *
 * Accepts a Starlight route id ("crisis/abuse/what-is-it") or a URL path
 * ("/es/crisis/").
 */
export function isAnalyticsAllowedPath(pathOrRouteId: string): boolean {
  const p = pathOrRouteId.replace(/^\/+/, '').toLowerCase();
  return !/^(es\/)?crisis(\/|$)/.test(p);
}

/**
 * Time zones treated as "Europe". The automatic Cloudflare mode this replaces
 * skipped EU visitors; a static site can't see a visitor's country, so the browser's
 * time zone stands in for it. This is deliberately broader than the EU (it covers
 * the UK, Switzerland, Norway and so on) and it never leaves the browser.
 */
export function isEuropeanTimeZone(timeZone: string | undefined): boolean {
  if (!timeZone) return false;
  return (
    timeZone.startsWith('Europe/') ||
    ['Atlantic/Canary', 'Atlantic/Madeira', 'Atlantic/Azores', 'Atlantic/Reykjavik', 'Atlantic/Faroe', 'Asia/Nicosia', 'Asia/Famagusta'].includes(timeZone)
  );
}
