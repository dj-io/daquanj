import type { Page } from '@playwright/test'

export type EmblemEntry = {
	firstPaintMs: number
	shownMs: number
	buildMs: number
	shadersLinkedAfterFirstDraw: number
	longestFrameMs: number
	layoutShift: number
	softwareRendered: boolean
}

type Recording = {
	shaderLinks: number[]
	frames: number[]
	layoutShift: number
	softwareRendered: boolean
}

declare global {
	interface Window {
		emblemEntry: Recording
	}
}

const INTRO_MS = 3600

export async function measureEmblemEntry(page: Page): Promise<EmblemEntry> {
	await page.addInitScript(recordEntry)
	await page.goto('/')
	await page.waitForFunction(
		(introMs) => {
			const [shown] = performance.getEntriesByName('emblem:shown')
			return shown && performance.now() > shown.startTime + introMs
		},
		INTRO_MS,
		{ timeout: 30_000 },
	)
	return page.evaluate(readEntry, INTRO_MS)
}

function recordEntry() {
	const recording: Recording = {
		shaderLinks: [],
		frames: [],
		layoutShift: 0,
		softwareRendered: false,
	}
	window.emblemEntry = recording

	const { linkProgram } = WebGL2RenderingContext.prototype
	WebGL2RenderingContext.prototype.linkProgram = function (program) {
		recording.shaderLinks.push(performance.now())
		const info = this.getExtension('WEBGL_debug_renderer_info')
		const name = info && this.getParameter(info.UNMASKED_RENDERER_WEBGL)
		recording.softwareRendered = /swiftshader|llvmpipe/i.test(String(name))
		linkProgram.call(this, program)
	}

	const recordFrame = (now: number) => {
		recording.frames.push(now)
		requestAnimationFrame(recordFrame)
	}
	requestAnimationFrame(recordFrame)

	new PerformanceObserver((list) => {
		for (const shift of list.getEntries()) {
			recording.layoutShift += (shift as unknown as { value: number }).value
		}
	}).observe({ type: 'layout-shift', buffered: true })
}

function readEntry(introMs: number): EmblemEntry {
	const { shaderLinks, frames, ...recording } = window.emblemEntry
	const [paint] = performance.getEntriesByName('first-contentful-paint')
	const [shown] = performance.getEntriesByName('emblem:shown')
	const [build] = performance.getEntriesByName('emblem:build')
	const intro = frames.filter(
		(at) => at >= shown.startTime && at <= shown.startTime + introMs,
	)
	const gaps = intro.slice(1).map((at, index) => at - intro[index])
	return {
		...recording,
		firstPaintMs: paint.startTime,
		shownMs: shown.startTime,
		buildMs: build.duration,
		shadersLinkedAfterFirstDraw: shaderLinks.filter(
			(at) => at > shown.startTime,
		).length,
		longestFrameMs: Math.max(...gaps),
	}
}
