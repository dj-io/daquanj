import { expect, test, type Page, type TestInfo } from '@playwright/test'
import { budgets } from '../budgets'
import { phoneTest } from '../phoneTest'
import { measureEmblemEntry, type EmblemEntry } from './measureEmblemEntry'

const { emblemEntry } = budgets

function report(testInfo: TestInfo, entry: EmblemEntry) {
	console.log(testInfo.title, entry)
}

test("the copy shows when the scene can't be built", async ({ page }) => {
	await page.addInitScript(() => {
		HTMLCanvasElement.prototype.getContext = () => null
	})
	await page.goto('/')
	await expectCopyShown(page)
})

test('the emblem enters without compiling a shader midway', async ({
	page,
}, testInfo) => {
	const entry = await measureEmblemEntry(page)
	report(testInfo, entry)
	await expectCopyShown(page)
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
	await expectCopyShown(page)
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
		() => performance.getEntriesByName('emblem:build').length,
	)
	await expectCopyShown(page)
	const emblem = page.getByRole('img', { name: 'DaquanJ' })
	const first = await emblem.screenshot()
	await page.waitForTimeout(1000)
	expect(await emblem.screenshot()).toEqual(first)
})

async function expectCopyShown(page: Page) {
	const heading = page.getByRole('heading', { level: 1 })
	const frame = [page.locator('nav').first(), page.locator('footer')]
	for (const part of [heading, ...frame]) {
		await expect.poll(() => part.evaluate(leastOpacity)).toBe(1)
	}
}

function leastOpacity(element: Element) {
	let opacity = 1
	for (let at: Element | null = element; at; at = at.parentElement) {
		opacity = Math.min(opacity, Number(getComputedStyle(at).opacity))
	}
	return opacity
}
