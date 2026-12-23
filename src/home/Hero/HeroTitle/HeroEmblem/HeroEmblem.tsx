'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { SceneCanvas } from '@/ui/media/SceneCanvas'
import { ScenePoster } from '@/ui/media/ScenePoster'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { Box } from '@/ui/primitives/Box'
import { letsTalkInterest } from '@/site/Header/LetsTalk/letsTalkInterest'
import { EMBLEM_POSTERS } from '@/home/Hero/HeroTitle/HeroEmblem/emblemPosters'
import { EmblemRunner } from '@/home/Hero/HeroTitle/HeroEmblem/EmblemRunner'
import { EMBLEM_SLOT } from '@/home/Hero/HeroTitle/HeroEmblem/emblemSlot'
import { pageBox } from '@/home/Hero/HeroTitle/HeroEmblem/pageBox'
import type { Placement } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'

type Phase = 'poster' | 'flying' | 'settled'

type HeroEmblemProps = {
	season?: Season
	gazeTarget?: HTMLElement
	onPress?: () => void
}

const AVATAR_ALT = 'DaquanJ'

function placementOf(element: HTMLElement): Placement {
	const { left, top, width, height } = pageBox(element)
	return { x: left + width / 2, y: top + height / 2, diameter: width }
}

function centerOf(element: HTMLElement) {
	const box = element.getBoundingClientRect()
	return { x: box.left + box.width / 2, y: box.top + box.height / 2 }
}

function useEmblem(season: Season | undefined, gazeTarget?: HTMLElement) {
	const reduceMotion = usePrefersReducedMotion()
	const slot = useRef<HTMLDivElement>(null)
	const canvas = useRef<HTMLCanvasElement>(null)
	const runner = useRef<EmblemRunner>(undefined)
	const [phase, setPhase] = useState<Phase>('poster')

	useEffect(() => {
		const element = slot.current
		if (!canvas.current || !element) return
		const running = new EmblemRunner(canvas.current, {
			slot: () => placementOf(element),
			season,
			onShown: () => setPhase('flying'),
			onSettled: () => setPhase('settled'),
		})
		runner.current = running
		return () => {
			running.dispose()
			setPhase('poster')
		}
	}, [season, reduceMotion])

	useEffect(() => {
		runner.current?.holdGazeOn(gazeTarget && (() => centerOf(gazeTarget)))
	}, [gazeTarget, season, reduceMotion])

	useEffect(
		() => letsTalkInterest.subscribe(() => runner.current?.cheer()),
		[],
	)

	const burst = useCallback(() => {
		const landing = runner.current?.burst()
		if (!landing) return
		setPhase('flying')
		void landing.then(() => setPhase('settled'))
	}, [])

	return { slot, canvas, phase, burst, reduceMotion }
}

export function HeroEmblem({ season, gazeTarget, onPress }: HeroEmblemProps) {
	const { slot, canvas, phase, burst, reduceMotion } = useEmblem(
		season,
		gazeTarget,
	)

	return (
		<Box
			ref={slot}
			className={EMBLEM_SLOT.className}
			onPointerEnter={burst}
			onClick={onPress}
		>
			<ScenePoster
				src={EMBLEM_POSTERS[season ?? 'everyday']}
				alt={AVATAR_ALT}
				bleed={EMBLEM_SLOT.posterBleed}
				sizes={EMBLEM_SLOT.posterSizes}
				priority
				shown={phase === 'poster'}
			/>
			{!reduceMotion && (
				<SceneCanvas
					ref={canvas}
					reach={phase === 'settled' ? 'around' : 'viewport'}
				/>
			)}
		</Box>
	)
}
