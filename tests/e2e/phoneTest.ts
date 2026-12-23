import { test } from '@playwright/test'

const CPU_SLOWDOWN = 4
const BYTES_PER_MEGABIT = 1024 ** 2 / 8

// Lighthouse's slow 4G, as it throttles through DevTools:
// https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md
const SLOW_4G = {
	offline: false,
	latency: 562.5,
	downloadThroughput: 1.6 * 0.9 * BYTES_PER_MEGABIT,
	uploadThroughput: 0.75 * 0.9 * BYTES_PER_MEGABIT,
}

export const phoneTest = test.extend({
	viewport: { width: 390, height: 844 },
	deviceScaleFactor: 3,
	isMobile: true,
	hasTouch: true,
	page: async ({ page }, runWith) => {
		const devtools = await page.context().newCDPSession(page)
		await devtools.send('Network.enable')
		await devtools.send('Network.emulateNetworkConditions', SLOW_4G)
		await devtools.send('Emulation.setCPUThrottlingRate', {
			rate: CPU_SLOWDOWN,
		})
		await runWith(page)
	},
})
