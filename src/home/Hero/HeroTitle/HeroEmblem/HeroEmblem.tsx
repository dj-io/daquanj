'use client'

import {
	useCallback,
	useEffect,
	useEffectEvent,
	useRef,
	useState,
	type RefObject,
} from 'react'
import { SceneCanvas } from '@/ui/media/SceneCanvas'
import { Box } from '@/ui/primitives/Box'
import { letsTalkInterest } from '@/site/Header/LetsTalk/letsTalkInterest'
import { useIntro } from '@/site/intro/useIntro'
import type { EmblemLayout } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import type { EmblemScene } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemScene'
import { createEmblemScene } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/createEmblemScene'
import type { Placement } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import { INTRO_STAGE } from '@/home/Hero/HeroTitle/HeroEmblem/introStage'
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

function useEmblemScene(
	canvas: RefObject<HTMLCanvasElement | null>,
	slot: RefObject<HTMLElement | null>,
	{ reduceMotion, season, onSettling, onSettled }: HeroEmblemProps,
) {
	const { isIntroComplete } = useIntro()
	const [scene, setScene] = useState<EmblemScene>()

	const onLoad = useEffectEvent((loaded: EmblemScene) => {
		setScene(loaded)
		if (reduceMotion) return loaded.drawStill()
		if (isIntroComplete) return loaded.goLive()
		void loaded.playIntro(onSettling).then(onSettled)
	})

	const onFail = useEffectEvent(() => {
		onSettling()
		onSettled()
	})

	useEffect(() => {
		const element = slot.current
		if (!canvas.current || !element) return
		let mounted = true
		let built: EmblemScene | undefined
		const layout: EmblemLayout = {
			viewport: () => ({
				width: window.innerWidth,
				height: window.innerHeight,
			}),
			introStart: INTRO_STAGE.placement,
			slot: () => placementOf(element),
		}
		createEmblemScene(canvas.current, layout, season)
			.then((loaded) => {
				if (!mounted) return loaded.dispose()
				built = loaded
				onLoad(loaded)
			})
			.catch(() => mounted && onFail())
		return () => {
			mounted = false
			built?.dispose()
		}
	}, [canvas, slot, season, reduceMotion])

	return scene
}

export function HeroEmblem(props: HeroEmblemProps) {
	const { gazeTarget, onPress } = props
	const slot = useRef<HTMLDivElement>(null)
	const canvas = useRef<HTMLCanvasElement>(null)
	const { isIntroComplete } = useIntro()
	const scene = useEmblemScene(canvas, slot, props)
	const [flying, setFlying] = useState(false)

	useEffect(() => {
		scene?.holdGazeOn(gazeTarget && (() => centerOf(gazeTarget)))
	}, [scene, gazeTarget])

	useEffect(() => {
		if (!scene) return
		return letsTalkInterest.subscribe(() => scene.cheer())
	}, [scene])

	const burst = useCallback(() => {
		const landing = scene?.burst()
		if (!landing) return
		setFlying(true)
		void landing.then(() => setFlying(false))
	}, [scene])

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
				reach={isIntroComplete && !flying ? 'around' : 'viewport'}
			/>
		</Box>
	)
}
