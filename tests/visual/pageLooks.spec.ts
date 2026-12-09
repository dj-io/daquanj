import { expect, test } from '@playwright/test'
import { sitePages } from '../e2e/sitePages'

const VIEWS = [
	{ name: 'desktop', width: 1440, height: 900 },
	{ name: 'phone', width: 390, height: 844 },
] as const

/** A screenshot's name for a page: `/writing/topic/notes` is `writing-topic-notes`. */
function shotName(path: string) {
	return path === '/' ? 'home' : path.slice(1).replaceAll('/', '-')
}

/** How long a page settles after loading, in ms: fonts and images. */
const SETTLE_MS = 1500
/** The share of pixels that may differ: anti-aliasing, not layout. */
const MAX_DIFF = 0.002

for (const scheme of ['light', 'dark'] as const) {
	for (const view of VIEWS) {
		test(`every page looks as it did: ${view.name}, ${scheme}`, async ({ page, request }) => {
			test.setTimeout(120_000)
			await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' })
			await page.setViewportSize({ width: view.width, height: view.height })
			for (const path of [...await sitePages(request), '/missing-page']) {
				await page.goto(path)
				await page.waitForTimeout(SETTLE_MS)
				await expect(page).toHaveScreenshot(`${shotName(path)}-${view.name}-${scheme}.png`, {
					fullPage: true,
					maxDiffPixelRatio: MAX_DIFF,
					animations: 'disabled',
				})
			}
		})
	}
}
