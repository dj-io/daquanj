import { expect, test } from '@playwright/test'
import { ARTICLE_COPY } from '@/writing/Article/articleCopy'
import { sitePages } from '../sitePages'

/** The posts the site publishes, as `/writing/<slug>`. */
async function postPaths(request: Parameters<typeof sitePages>[0]) {
	return (await sitePages(request)).filter((path) => /^\/writing\/(?!topic\/)[^/]+$/.test(path))
}

test('the writing index links every published post', async ({ page, request }) => {
	await page.goto('/writing')
	for (const path of await postPaths(request)) {
		await expect(page.locator(`a[href="${path}"]`).first(), path).toBeVisible()
	}
})

test('every post serves its Markdown and its JSON, and is in the RSS feed', async ({ request }) => {
	const feed = await (await request.get('/writing/rss.xml')).text()
	for (const path of await postPaths(request)) {
		const markdown = await request.get(`${path}/index.md`)
		expect(markdown.status(), `${path}/index.md`).toBe(200)
		expect(await markdown.text(), `${path}/index.md`).toMatch(/^---\ntitle: .+/)
		const json = await request.get(`${path}/article.json`)
		expect(json.status(), `${path}/article.json`).toBe(200)
		expect(feed, path).toContain(path)
	}
})

test("every link in a post's contents lands on a heading that exists", async ({ page, request }) => {
	for (const path of await postPaths(request)) {
		await page.goto(path)
		const contents = page.getByText(ARTICLE_COPY.contents)
		if (!(await contents.count())) continue
		await contents.click()
		const ids = await page.locator('a[href^="#"]').evaluateAll((links) =>
			links.map((link) => link.getAttribute('href')!.slice(1)),
		)
		for (const id of ids) {
			await expect(page.locator(`[id="${id}"]`), `${path}#${id}`).toHaveCount(1)
		}
	}
})

test("a post's pager shares its link", async ({ page, context, request }) => {
	await context.grantPermissions(['clipboard-read', 'clipboard-write'])
	const [path] = await postPaths(request)
	await page.goto(path)
	await page.evaluate(() => Object.defineProperty(navigator, 'share', { value: undefined }))
	await page.getByRole('button', { name: ARTICLE_COPY.share }).click()
	await expect(page.getByRole('button', { name: ARTICLE_COPY.copied })).toBeVisible()
	expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(path)
})
