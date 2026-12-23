'use client'

import {
	useCallback,
	useEffect,
	useEffectEvent,
	useRef,
	useState,
} from 'react'
import { SceneCanvas } from '@/ui/media/SceneCanvas'
import { Box } from '@/ui/primitives/Box'
import { letsTalkInterest } from '@/site/Header/LetsTalk/letsTalkInterest'
import { useIntro } from '@/site/intro/useIntro'
import { EmblemRunner } from '@/home/Hero/HeroTitle/HeroEmblem/EmblemRunner'
import type { Placement } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import { pageBox } from '@/home/Hero/HeroTitle/HeroEmblem/pageBox'
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'

type HeroEmblemProps = {
	reduceMotion: boolean
	season?: Season
	onSettling: () => void
	onSettled: () => void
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

function useEmblem({
	reduceMotion,
	season,
	onSettling,
	onSettled,
	gazeTarget,
}: HeroEmblemProps) {
	const { isIntroComplete } = useIntro()
	const slot = useRef<HTMLDivElement>(null)
	const canvas = useRef<HTMLCanvasElement>(null)
	const runner = useRef<EmblemRunner>(undefined)
	const [flying, setFlying] = useState(false)
	const isIntroOver = useEffectEvent(() => isIntroComplete)
	const showCopy = useEffectEvent(onSettling)
	const finishIntro = useEffectEvent(onSettled)

	useEffect(() => {
		const element = slot.current
		if (!canvas.current || !element) return
		const running = new EmblemRunner(canvas.current, {
			slot: () => placementOf(element),
			season,
			still: reduceMotion,
			isIntroOver: () => isIntroOver(),
			onShrinking: () => showCopy(),
			onSettled: () => finishIntro(),
		})
		runner.current = running
		return () => running.dispose()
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
		setFlying(true)
		void landing.then(() => setFlying(false))
	}, [])

	const reach: 'around' | 'viewport' =
		isIntroComplete && !flying ? 'around' : 'viewport'
	return { slot, canvas, reach, burst }
}

export function HeroEmblem(props: HeroEmblemProps) {
	const { slot, canvas, reach, burst } = useEmblem(props)

	return (
		<Box
			ref={slot}
			className='relative h-28 w-28'
			onPointerEnter={burst}
			onClick={props.onPress}
		>
			<SceneCanvas ref={canvas} label={EMBLEM_LABEL} reach={reach} />
		</Box>
	)
}
