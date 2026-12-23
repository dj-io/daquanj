import { expect, test, type TestInfo } from '@playwright/test'
import { PROJECTS } from '@/home/ProjectRow/projects'
import { budgets } from '../budgets'
import { phoneTest } from '../phoneTest'
import { measureEmblemEntry, type EmblemEntry } from './measureEmblemEntry'

const { emblemEntry } = budgets

function report(testInfo: TestInfo, entry: EmblemEntry) {
	console.log(testInfo.title, entry)
}

test.describe('before any JavaScript runs', () => {
	test.use({ javaScriptEnabled: false })

	test('the emblem, copy, projects, header and footer show', async ({ page }) => {
		await page.goto('/')
		const emblem = page.getByRole('img', { name: 'DaquanJ' })
		const heading = page.getByRole('heading', { level: 1 })
		const projects = PROJECTS.map(({ handle }) =>
			page
				.getByRole('link')
				.filter({ has: page.getByText(handle, { exact: true }) }),
		)
		const frame = [page.locator('nav').first(), page.locator('footer')]
		for (const part of [emblem, heading, ...projects, ...frame]) {
			await expect(part).toBeVisible()
			expect(await part.evaluate(leastOpacity)).toBe(1)
		}
	})
})

test('the emblem enters without compiling a shader midway', async ({
	page,
}, testInfo) => {
	const entry = await measureEmblemEntry(page)
	report(testInfo, entry)
	expect(entry.shadersLinkedAfterFirstDraw).toBe(
		emblemEntry.shadersLinkedAfterFirstDraw,
	)
	expect(entry.layoutShift).toBeLessThan(budgets.layoutShift)
})

phoneTest('the emblem enters smoothly on a slow phone', async ({
	page,
}, testInfo) => {
	const entry = await measureEmblemEntry(page)
	report(testInfo, entry)
	expect(entry.shadersLinkedAfterFirstDraw).toBe(
		emblemEntry.shadersLinkedAfterFirstDraw,
	)
	expect(entry.layoutShift).toBeLessThan(budgets.layoutShift)
	test.skip(entry.softwareRendered, 'Frame times need a GPU.')
	expect(entry.shownMs).toBeLessThan(emblemEntry.phoneShownMs)
	expect(entry.longestFrameMs).toBeLessThan(emblemEntry.phoneLongestFrameMs)
})

test('the poster stands alone when motion is reduced', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' })
	await page.goto('/')
	await expect(page.locator('canvas')).toHaveCount(0)
	await expect(page.getByRole('img', { name: 'DaquanJ' })).toBeVisible()
})

function leastOpacity(element: Element) {
	let opacity = 1
	for (let at: Element | null = element; at; at = at.parentElement) {
		opacity = Math.min(opacity, Number(getComputedStyle(at).opacity))
	}
	return opacity
}
