import { expect, test } from '@playwright/test'
import { HERO_COPY } from '@/home/Hero/heroCopy'
import type { HeroRole } from '@/home/Hero/heroRole/HeroRole'
import { PROJECTS } from '@/home/ProjectRow/projects'
import { watchErrors } from '../watchErrors'

const ROLES = Object.keys(HERO_COPY) as HeroRole[]

for (const role of ROLES) {
	test(`?role=${role} shows that role's heading`, async ({ page }) => {
		await page.emulateMedia({ reducedMotion: 'reduce' })
		await page.goto(`/?role=${role}`)
		await expect(page.getByRole('heading', { level: 1 })).toContainText(
			HERO_COPY[role].heading.trim(),
		)
	})
}

test('an unknown role gets the default heading', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' })
	await page.goto('/?role=nobody')
	await expect(page.getByRole('heading', { level: 1 })).toContainText(
		HERO_COPY.pe.heading.trim(),
	)
})

test('the intro plays through: the avatar settles, then the heading, projects and header appear, with no errors', async ({ page }) => {
	const errors = watchErrors(page)
	await page.goto('/')
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
	for (const project of PROJECTS) {
		await expect(page.getByRole('link', { name: project.handle, exact: true })).toBeVisible()
	}
	await expect(page.locator('nav').first()).toHaveCSS('opacity', '1', { timeout: 5000 })
	expect(errors).toEqual([])
})

test("hovering a project opens its card with the role and what was done", async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' })
	await page.goto('/')
	for (const project of PROJECTS) {
		await page.getByRole('link', { name: project.handle, exact: true }).hover()
		const card = page.getByRole('dialog')
		await expect(card).toContainText(project.info.role)
		await expect(card).toContainText(project.info.contributions)
		await page.mouse.move(0, 0)
		await expect(card).toBeHidden()
	}
})
