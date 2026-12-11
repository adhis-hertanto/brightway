/** Prefix a site path with the deploy base (e.g. /brightway on GitHub Pages). */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (path.startsWith('#') || /^[a-z]+:/i.test(path)) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Site routes. One entry per page pair in the design. */
export const routes = {
  home: '/',
  nitrile: '/products/nitrile/',
  latex: '/products/latex/',
  cleanroom: '/products/cleanroom/',
  neoprene: '/products/neoprene/',
  about: '/about/',
  certifications: '/certifications/',
  contact: '/contact/',
  alertWebsites: '/alerts/false-websites/',
  alertEmails: '/alerts/spoofing-emails/',
  alertProducts: '/alerts/counterfeit-products/',
  privacy: '/privacy-policy/'
} as const;

export type RouteKey = keyof typeof routes;

/**
 * Company brochure. "Download Brochure" opens this file in a new tab.
 * Add the PDF at public/files/brightway-brochure.pdf (or change this path).
 */
export const brochurePath = '/files/brightway-brochure.pdf';
