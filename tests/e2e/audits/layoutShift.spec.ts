import { expect, test, type Page } from '@playwright/test'
import { budgets } from '../budgets'
import { sitePages } from '../sitePages'

const VIEWS = [
	{ name: 'desktop', width: 1440, height: 900 },
	{ name: 'phone', width: 390, height: 844 },
] as const

/** How long the home page's intro takes to settle, in ms. */
const INTRO_MS = 3000

type Shift = { value: number; moved: string[] }

/** Records every layout shift from the first paint, and what moved. */
async function recordShifts(page: Page) {
	await page.addInitScript(() => {
		const shifts: Shift[] = []
		Object.assign(window, { shifts })
		const describe = (node: Node | null) => {
			const element = node instanceof Element ? node : node?.parentElement
			return element ? element.outerHTML.slice(0, 80) : '?'
		}
		new PerformanceObserver((list) => {
			for (const entry of list.getEntries() as Array<PerformanceEntry & {
				value: number
				hadRecentInput: boolean
				sources: Array<{ node: Node | null }>
			}>) {
				if (entry.hadRecentInput) continue
				shifts.push({ value: entry.value, moved: entry.sources.map((source) => describe(source.node)) })
			}
		}).observe({ type: 'layout-shift', buffered: true })
	})
}

/** Lets the intro play, scrolls to the bottom, then reads what shifted. */
async function shiftsAfterLoad(page: Page): Promise<Shift[]> {
	await page.waitForTimeout(INTRO_MS)
	await page.evaluate(async () => {
		for (let y = 0; y < document.body.scrollHeight; y += 500) {
			window.scrollTo(0, y)
			await new Promise((resolve) => setTimeout(resolve, 120))
		}
	})
	await page.waitForTimeout(500)
	return page.evaluate(() => (window as unknown as { shifts: Shift[] }).shifts)
}

for (const view of VIEWS) {
	test(`no page shifts its layout as it loads, plays its intro and scrolls: ${view.name}`, async ({ page, request }) => {
		test.setTimeout(180_000)
		await page.setViewportSize({ width: view.width, height: view.height })
		await recordShifts(page)
		const over: string[] = []
		for (const path of await sitePages(request)) {
			await page.goto(path)
			const shifts = await shiftsAfterLoad(page)
			const total = shifts.reduce((sum, shift) => sum + shift.value, 0)
			if (total > budgets.layoutShift) {
				const moved = [...new Set(shifts.flatMap((shift) => shift.moved))]
				over.push(`${path}: ${total.toFixed(4)}, moved ${moved.join(', ')}`)
			}
		}
		expect(over).toEqual([])
	})
}
