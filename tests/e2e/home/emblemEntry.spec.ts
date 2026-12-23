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

	test('the copy, projects, header and footer show', async ({ page }) => {
		await page.goto('/')
		const heading = page.getByRole('heading', { level: 1 })
		const projects = PROJECTS.map(({ handle }) =>
			page
				.getByRole('link')
				.filter({ has: page.getByText(handle, { exact: true }) }),
		)
		const frame = [page.locator('nav').first(), page.locator('footer')]
		for (const part of [heading, ...projects, ...frame]) {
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

test('the emblem holds still when motion is reduced', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' })
	await page.goto('/')
	await page.waitForFunction(
		() => performance.getEntriesByName('emblem:shown').length,
	)
	const emblem = page.getByRole('img', { name: 'DaquanJ' })
	const first = await emblem.screenshot()
	await page.waitForTimeout(1000)
	expect(await emblem.screenshot()).toEqual(first)
})

function leastOpacity(element: Element) {
	let opacity = 1
	for (let at: Element | null = element; at; at = at.parentElement) {
		opacity = Math.min(opacity, Number(getComputedStyle(at).opacity))
	}
	return opacity
}
