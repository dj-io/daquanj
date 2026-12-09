import { expect, test, type Page } from '@playwright/test'
import { CONTACT_COPY } from '@/site/Header/Contact/contactCopy'

async function openContact(page: Page) {
	await page.emulateMedia({ reducedMotion: 'reduce' })
	await page.goto('/writing')
	await page.getByRole('button', { name: CONTACT_COPY.action }).click()
	return page.getByRole('dialog', { name: CONTACT_COPY.title })
}

async function fill(page: Page) {
	await page.getByLabel(CONTACT_COPY.email.label).fill('reader@example.com')
	await page.getByLabel(CONTACT_COPY.message.label).fill('Hello there.')
}

test('the contact dialog is a modal dialog: focus moves in, Escape closes it, focus returns', async ({ page }) => {
	const dialog = await openContact(page)
	await expect(dialog).toBeVisible()
	await expect(dialog.locator(':focus')).toHaveCount(1)
	await page.keyboard.press('Escape')
	await expect(dialog).toBeHidden()
	await expect(page.getByRole('button', { name: CONTACT_COPY.action })).toBeFocused()
})

test('the form needs an email and a message before it sends', async ({ page }) => {
	let posted = false
	await page.route('/api/contact', (route) => {
		posted = true
		return route.fulfill({ status: 200, json: {} })
	})
	const dialog = await openContact(page)
	await dialog.getByRole('button', { name: CONTACT_COPY.send }).click()
	await expect(dialog).toBeVisible()
	expect(posted).toBe(false)
})

test('a sent message says so and clears the form', async ({ page }) => {
	await page.route('/api/contact', (route) => route.fulfill({ status: 200, json: {} }))
	const dialog = await openContact(page)
	await fill(page)
	await dialog.getByRole('button', { name: CONTACT_COPY.send }).click()
	await expect(dialog.getByText(CONTACT_COPY.sent)).toBeVisible()
	await expect(page.getByLabel(CONTACT_COPY.message.label)).toHaveValue('')
})

test('a failed send says so and keeps what was typed', async ({ page }) => {
	await page.route('/api/contact', (route) => route.fulfill({ status: 500, json: {} }))
	const dialog = await openContact(page)
	await fill(page)
	await dialog.getByRole('button', { name: CONTACT_COPY.send }).click()
	await expect(dialog.getByText(CONTACT_COPY.failed)).toBeVisible()
	await expect(page.getByLabel(CONTACT_COPY.message.label)).toHaveValue('Hello there.')
})

test('the contact API refuses a message without an email or a body', async ({ request }) => {
	const response = await request.post('/api/contact', { data: { name: 'No one' } })
	expect(response.status()).toBe(400)
})
