'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { SceneCanvas } from '@/ui/media/SceneCanvas'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { Box } from '@/ui/primitives/Box'
import { letsTalkInterest } from '@/site/Header/LetsTalk/letsTalkInterest'
import { EmblemRunner } from '@/home/Hero/HeroTitle/HeroEmblem/EmblemRunner'
import { pageBox } from '@/home/Hero/HeroTitle/HeroEmblem/pageBox'
import type { Placement } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'

type HeroEmblemProps = {
	season?: Season
	gazeTarget?: HTMLElement
	onPress?: () => void
}

const EMBLEM_LABEL = 'DaquanJ'

function placementOf(element: HTMLElement): Placement {
	const { left, top, width, height } = pageBox(element)
	return { x: left + width / 2, y: top + height / 2, diameter: width }
}

function centerOf(element: HTMLElement) {
	const box = element.getBoundingClientRect()
	return { x: box.left + box.width / 2, y: box.top + box.height / 2 }
}

function useEmblem(season: Season | undefined, gazeTarget?: HTMLElement) {
	const still = usePrefersReducedMotion()
	const slot = useRef<HTMLDivElement>(null)
	const canvas = useRef<HTMLCanvasElement>(null)
	const runner = useRef<EmblemRunner>(undefined)
	const [flying, setFlying] = useState(false)

	useEffect(() => {
		const element = slot.current
		if (!canvas.current || !element) return
		const running = new EmblemRunner(canvas.current, {
			slot: () => placementOf(element),
			season,
			still,
		})
		runner.current = running
		return () => running.dispose()
	}, [season, still])

	useEffect(() => {
		runner.current?.holdGazeOn(gazeTarget && (() => centerOf(gazeTarget)))
	}, [gazeTarget, season, still])

	useEffect(
		() => letsTalkInterest.subscribe(() => runner.current?.cheer()),
		[],
	)

	const burst = useCallback(() => {
		const landing = runner.current?.burst()
		if (!landing) return
		setFlying(true)
		void landing.then(() => setFlying(false))
	}, [])

	return { slot, canvas, flying, burst }
}

export function HeroEmblem({ season, gazeTarget, onPress }: HeroEmblemProps) {
	const { slot, canvas, flying, burst } = useEmblem(season, gazeTarget)

	return (
		<Box
			ref={slot}
			className='relative h-28 w-28'
			onPointerEnter={burst}
			onClick={onPress}
		>
			<SceneCanvas
				ref={canvas}
				label={EMBLEM_LABEL}
				reach={flying ? 'viewport' : 'around'}
			/>
		</Box>
	)
}
