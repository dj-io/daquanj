'use client'

import { useEffect, useState } from 'react'
import { SceneCanvas } from '@/ui/media/SceneCanvas'
import { Box } from '@/ui/primitives/Box'
import { createEmblemScene } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/createEmblemScene'
import type { EmblemLayout } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'
import { INTRO_STAGE } from '@/home/Hero/HeroTitle/HeroEmblem/introStage'
import { pageBox } from '@/home/Hero/HeroTitle/HeroEmblem/pageBox'

// `crop` is in the canvas's own pixels; `size` is what to save it at.
export type PosterFrame = {
	png: string
	crop: { left: number; top: number; width: number; height: number }
	size: number
}

declare global {
	interface Window {
		emblemPosters?: Record<string, PosterFrame>
	}
}

// Keyed like `EMBLEM_POSTERS`, so a season without a poster fails to compile.
const DRESSES: Record<Season | 'everyday', Season | undefined> = {
	everyday: undefined,
	christmas: 'christmas',
}
// Matches how `ScenePoster` lays the poster out: 3.2 times the stage's width.
const BLEED = 3.2

// The browser clears the canvas once it's shown, so the frame is read back
// immediately.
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
	void scene.playIntro(() => undefined)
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
