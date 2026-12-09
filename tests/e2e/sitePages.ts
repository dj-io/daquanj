import type { APIRequestContext } from '@playwright/test'

/**
 * Every page the site publishes, as paths, read from its own sitemap so a
 * new post or topic is tested without touching the tests.
 */
export async function sitePages(request: APIRequestContext): Promise<string[]> {
	const sitemap = await (await request.get('/sitemap.xml')).text()
	return [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
		([, url]) => new URL(url).pathname,
	)
}
