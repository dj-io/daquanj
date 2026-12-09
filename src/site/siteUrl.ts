/**
 * The site's origin, without a trailing slash: the configured URL, the
 * Vercel deployment, or local.
 */
export const SITE_URL = (
	process.env.NEXT_PUBLIC_SITE_URL ||
	(process.env.VERCEL_URL
		? `https://${process.env.VERCEL_URL}`
		: 'http://localhost:3000')
).replace(/\/+$/, '')
