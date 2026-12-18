// Without a trailing slash: the configured URL, then the Vercel deployment,
// then local.
export const SITE_URL = (
	process.env.NEXT_PUBLIC_SITE_URL ||
	(process.env.VERCEL_URL
		? `https://${process.env.VERCEL_URL}`
		: 'http://localhost:3000')
).replace(/\/+$/, '')
