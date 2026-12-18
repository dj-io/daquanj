'use client'

import { useEffect, useState } from 'react'
import { SceneCanvas } from '@/ui/media/SceneCanvas'
import { Box } from '@/ui/primitives/Box'
import { createEmblemScene } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/createEmblemScene'
import type { EmblemLayout } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import type { Placement } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'
import { EMBLEM_SLOT } from '@/home/Hero/HeroTitle/HeroEmblem/emblemSlot'
import { INTRO_STAGE } from '@/home/Hero/HeroTitle/HeroEmblem/introStage'
import { pageBox } from '@/home/Hero/HeroTitle/HeroEmblem/pageBox'

export type PosterFrame = {
	png: string
	crop: { left: number; top: number; width: number; height: number }
	size: number
}

type SeasonPosters = { intro: PosterFrame; resting: PosterFrame }

declare global {
	interface Window {
		emblemPosters?: Record<string, SeasonPosters>
	}
}

const DRESSES: Record<Season | 'everyday', Season | undefined> = {
	everyday: undefined,
	christmas: 'christmas',
}

function framePoster(
	canvas: HTMLCanvasElement,
	png: string,
	{ x, y, diameter }: Placement,
	bleed: number,
): PosterFrame {
	const frame = pageBox(canvas)
	const ratio = canvas.width / frame.width
	const span = bleed * diameter
	const side = Math.round(span * ratio)
	return {
		png,
		crop: {
			left: Math.round((x - span / 2 - frame.left) * ratio),
			top: Math.round((y - span / 2 - frame.top) * ratio),
			width: side,
			height: side,
		},
		size: Math.round(span),
	}
}

async function captureSeason(
	canvas: HTMLCanvasElement,
	slotBox: HTMLElement,
	season: Season | undefined,
): Promise<SeasonPosters> {
	const viewport = { width: window.innerWidth, height: window.innerHeight }
	const center = {
		x: window.scrollX + viewport.width / 2,
		y: window.scrollY + viewport.height / 2,
	}
	const stage = { ...center, diameter: INTRO_STAGE.diameter(viewport) }
	const slot = { ...center, diameter: pageBox(slotBox).width }
	const layout: EmblemLayout = {
		viewport: () => viewport,
		introStart: () => stage,
		slot: () => slot,
	}
	const scene = await createEmblemScene(canvas, layout, season)
	const resting = scene.renderRestingPoster()
	const intro = scene.renderIntroPoster()
	scene.dispose()
	return {
		resting: framePoster(canvas, resting, slot, EMBLEM_SLOT.posterBleed),
		intro: framePoster(canvas, intro, stage, INTRO_STAGE.posterBleed),
	}
}

async function capturePosters(
	canvas: HTMLCanvasElement,
	slotBox: HTMLElement,
) {
	const posters: Record<string, SeasonPosters> = {}
	for (const [name, season] of Object.entries(DRESSES)) {
		posters[name] = await captureSeason(canvas, slotBox, season)
	}
	return posters
}

export function PosterCapture() {
	const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null)
	const [slotBox, setSlotBox] = useState<HTMLDivElement | null>(null)

	useEffect(() => {
		if (!canvas || !slotBox) return
		void capturePosters(canvas, slotBox).then((posters) => {
			window.emblemPosters = posters
		})
	}, [canvas, slotBox])

	return (
		<Box className='relative h-svh w-full'>
			<SceneCanvas ref={setCanvas} reach='viewport' />
			<Box ref={setSlotBox} className={EMBLEM_SLOT.className} />
		</Box>
	)
}
