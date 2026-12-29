/**
 * The live address, for links in search results and social previews. Vercel
 * fills this in from the project's production domain, so nothing needs
 * changing here when the domain does.
 */
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";
