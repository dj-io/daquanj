import { expect, test } from '@playwright/test'
import { THEME_COPY } from '@/site/Header/Theme/themeCopy'
import { sitePages } from '../sitePages'

test('the theme action flips light and dark, and the choice survives a reload', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
	await page.goto('/writing')
	const html = page.locator('html')
	await expect(html).not.toHaveClass(/\bdark\b/)
	await page.getByRole('button', { name: THEME_COPY.action }).click()
	await expect(html).toHaveClass(/\bdark\b/)
	await page.reload()
	await expect(html).toHaveClass(/\bdark\b/)
})

test('on a post, the header slides away as you read and comes back at the top', async ({ page, request }) => {
	const post = (await sitePages(request)).find((path) => /^\/writing\/(?!topic\/)[^/]+$/.test(path))!
	await page.goto(post)
	const nav = page.locator('nav').first()
	await expect(nav).toBeVisible()
	await page.mouse.wheel(0, 1500)
	await expect(nav).toHaveJSProperty('inert', true)
	await expect(nav).toHaveCSS('opacity', '0')
	await page.mouse.wheel(0, -5000)
	await expect(nav).toHaveJSProperty('inert', false)
	await expect(nav).toHaveCSS('opacity', '1')
})
