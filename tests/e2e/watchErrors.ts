import type { Page } from '@playwright/test'

/**
 * Collects what goes wrong on a page as it's used: script errors, console
 * errors, and any request the site answers with a 4xx or 5xx.
 */
export function watchErrors(page: Page): string[] {
	const errors: string[] = []
	page.on('pageerror', (error) => errors.push(error.message))
	page.on('console', (message) => {
		if (message.type() === 'error') errors.push(message.text())
	})
	page.on('response', (response) => {
		if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`)
	})
	return errors
}
