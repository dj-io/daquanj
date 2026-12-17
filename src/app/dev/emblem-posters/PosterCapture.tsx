'use client'

import { useEffect, useState } from 'react'
import { SceneCanvas } from '@/ui/media/SceneCanvas'
import { Box } from '@/ui/primitives/Box'
import { createEmblemScene } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/createEmblemScene'
import type { EmblemLayout } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'
import { INTRO_STAGE } from '@/home/Hero/HeroTitle/HeroEmblem/introStage'
import { pageBox } from '@/home/Hero/HeroTitle/HeroEmblem/pageBox'

/**
 * One poster's frame: the whole canvas as a PNG, the square to crop from
 * it, in the canvas's own pixels, and the size to save it at.
 */
export type PosterFrame = {
	png: string
	crop: { left: number; top: number; width: number; height: number }
	size: number
}

declare global {
	interface Window {
		/** Every poster's frame, by season, once they're all rendered. */
		emblemPosters?: Record<string, PosterFrame>
	}
}

// What the avatar wears for each poster: every season, and the days
// between. Keyed as `EMBLEM_POSTERS` is, so a season without a poster
// fails to compile.
const DRESSES: Record<Season | 'everyday', Season | undefined> = {
	everyday: undefined,
	christmas: 'christmas',
}
// The poster spreads this many times the stage's width round it, as
// `ScenePoster` lays it out.
const BLEED = 3.2

// The intro's first frame, dressed for `season`, on a stage in the
// middle of the window. The scene draws it as the intro starts and the
// browser clears it once it's shown, so it's read back at once.
async function captureFrame(
	canvas: HTMLCanvasElement,
	season: Season | undefined,
): Promise<PosterFrame> {
	const viewport = { width: window.innerWidth, height: window.innerHeight }
	const stage = {
		x: window.scrollX + viewport.width / 2,
		y: window.scrollY + viewport.height / 2,
		diameter: INTRO_STAGE.diameter(viewport),
	}
	const layout: EmblemLayout = {
		viewport: () => viewport,
		introStart: () => stage,
		slot: () => stage,
	}
	const scene = await createEmblemScene(canvas, layout, season)
	void scene.intro(() => undefined)
	const png = canvas.toDataURL('image/png')
	scene.dispose()
	const frame = pageBox(canvas)
	const ratio = canvas.width / frame.width
	const span = BLEED * stage.diameter
	const side = Math.round(span * ratio)
	return {
		png,
		crop: {
			left: Math.round((stage.x - span / 2 - frame.left) * ratio),
			top: Math.round((stage.y - span / 2 - frame.top) * ratio),
			width: side,
			height: side,
		},
		size: Math.round(span),
	}
}

async function capturePosters(canvas: HTMLCanvasElement) {
	const frames: Record<string, PosterFrame> = {}
	for (const [name, season] of Object.entries(DRESSES)) {
		frames[name] = await captureFrame(canvas, season)
	}
	return frames
}

/**
 * A window-filling canvas that renders the intro's first frame for every
 * season, one after another, and leaves them on `window.emblemPosters`.
 */
export function PosterCapture() {
	const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null)

	useEffect(() => {
		if (!canvas) return
		void capturePosters(canvas).then((frames) => {
			window.emblemPosters = frames
		})
	}, [canvas])

	return (
		<Box className='relative h-svh w-full'>
			<SceneCanvas ref={setCanvas} reach='viewport' />
		</Box>
	)
}
