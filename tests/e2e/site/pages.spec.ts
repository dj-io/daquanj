import { expect, test } from '@playwright/test'
import { sitePages } from '../sitePages'
import { watchErrors } from '../watchErrors'

test('every page in the sitemap renders one level-one heading, with no errors', async ({ page, request }) => {
	const errors = watchErrors(page)
	const pages = await sitePages(request)
	expect(pages.length).toBeGreaterThan(2)
	for (const path of pages) {
		const response = await page.goto(path)
		expect(response?.status(), path).toBe(200)
		await expect(page.getByRole('heading', { level: 1 }), path).toHaveCount(1)
	}
	expect(errors).toEqual([])
})

test('robots.txt lets crawlers in and points at the sitemap', async ({ request }) => {
	const robots = await (await request.get('/robots.txt')).text()
	expect(robots).toContain('Allow: /')
	expect(robots).toMatch(/Sitemap: .+\/sitemap\.xml/)
})

test('every page puts its title and description in <head>', async ({ request }) => {
	for (const path of await sitePages(request)) {
		const html = await (await request.get(path)).text()
		const head = html.slice(0, html.indexOf('</head>'))
		expect(head, path).toMatch(/<title>[^<]+<\/title>/)
		expect(head, path).toMatch(/<meta name="description" content="[^"]+"/)
	}
})
