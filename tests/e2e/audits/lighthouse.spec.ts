import { chromium, expect, test } from '@playwright/test'
import lighthouse, { type Config, type Flags } from 'lighthouse'
import desktopConfig from 'lighthouse/core/config/desktop-config.js'
import { budgets } from '../budgets'
import { sitePages } from '../sitePages'

const PORT = 9333
const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo'] as const

/**
 * The two devices Lighthouse scores. Desktop simulates its throttling, as
 * jac's do. The phone throttles for real: on localhost every script lands
 * before the first paint, so a simulated phone charges them all to it; real
 * throttling paints the HTML first, as a phone on a network does.
 */
const DEVICES: Array<{ name: string; config?: Config; flags: Flags }> = [
	{ name: 'desktop', config: desktopConfig, flags: {} },
	{ name: 'phone', flags: { throttlingMethod: 'devtools' } },
]

for (const device of DEVICES) {
	test(`Lighthouse scores every page within budget: ${device.name}`, async ({ baseURL, request }) => {
		test.setTimeout(300_000)
		const browser = await chromium.launch({
			channel: 'chrome',
			args: [`--remote-debugging-port=${PORT}`],
		})
		const under: string[] = []
		try {
			for (const path of await sitePages(request)) {
				const result = await lighthouse(
					`${baseURL}${path}`,
					{ ...device.flags, port: PORT, output: 'json', logLevel: 'error', onlyCategories: [...CATEGORIES] },
					device.config,
				)
				const { categories, audits } = result!.lhr
				const failing = Object.values(audits)
					.filter((audit) => audit.score !== null && audit.score < 1 && audit.scoreDisplayMode === 'binary')
					.map((audit) => audit.id)
				for (const category of CATEGORIES) {
					const score = categories[category].score ?? 0
					if (score < budgets.lighthouse[category]) {
						under.push(`${path} ${category}: ${score} (failing: ${failing.join(', ') || 'none'})`)
					}
				}
			}
		} finally {
			await browser.close()
		}
		expect(under).toEqual([])
	})
}
