/** Public address of the site, without a trailing slash. Used for links shared outside it. */
export const siteUrl = (process.env.SITE_URL?.trim() || 'http://localhost:3000').replace(/\/+$/, '')
