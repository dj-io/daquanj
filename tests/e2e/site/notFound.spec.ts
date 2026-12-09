import { expect, test } from '@playwright/test'

test('an unknown address answers 404', async ({ page }) => {
	const response = await page.goto('/missing-page')
	expect(response?.status()).toBe(404)
	await expect(page.getByRole('heading', { level: 1 })).toContainText('404')
})

test('an unknown post or topic answers 404', async ({ request }) => {
	for (const path of ['/writing/no-such-post', '/writing/topic/no-such-topic']) {
		expect((await request.get(path)).status(), path).toBe(404)
	}
})
