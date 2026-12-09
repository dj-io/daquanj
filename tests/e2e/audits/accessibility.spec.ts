import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { PROJECTS } from '@/home/ProjectRow/projects'
import { CONTACT_COPY } from '@/site/Header/Contact/contactCopy'
import { sitePages } from '../sitePages'

const SCHEMES = ['light', 'dark'] as const
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']

/** What axe finds on the page as it stands, by rule and element. */
async function violations(page: Page) {
	const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze()
	return violations.map(({ id, help, nodes }) => ({
		id,
		help,
		targets: nodes.map((node) => node.target.join(' ')),
	}))
}

/** Scrolls top to bottom and back, so everything lazy has drawn. */
async function scrollThrough(page: Page) {
	await page.evaluate(async () => {
		for (let y = 0; y < document.body.scrollHeight; y += 600) {
			window.scrollTo(0, y)
			await new Promise((resolve) => setTimeout(resolve, 100))
		}
		window.scrollTo(0, 0)
	})
}

for (const colorScheme of SCHEMES) {
	test(`every page, and the 404, has no accessibility violations: ${colorScheme}`, async ({ page, request }) => {
		await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
		const found: Record<string, unknown> = {}
		for (const path of [...await sitePages(request), '/missing-page']) {
			await page.goto(path)
			await scrollThrough(page)
			const pageViolations = await violations(page)
			if (pageViolations.length) found[path] = pageViolations
		}
		expect(found).toEqual({})
	})

	test(`the open contact dialog has no accessibility violations: ${colorScheme}`, async ({ page }) => {
		await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
		await page.goto('/writing')
		await page.getByRole('button', { name: CONTACT_COPY.action }).click()
		await expect(page.getByRole('dialog')).toBeVisible()
		expect(await violations(page)).toEqual([])
	})

	test(`an open project card has no accessibility violations: ${colorScheme}`, async ({ page }) => {
		await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
		await page.goto('/')
		await page.getByRole('link', { name: PROJECTS[0].handle, exact: true }).hover()
		await expect(page.getByRole('dialog')).toBeVisible()
		expect(await violations(page)).toEqual([])
	})
}
