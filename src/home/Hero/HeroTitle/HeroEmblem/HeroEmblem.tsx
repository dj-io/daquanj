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
import { ScenePoster } from '@/ui/media/ScenePoster'
import { ViewportFrame } from '@/ui/layout/ViewportFrame'
import { Box } from '@/ui/primitives/Box'
import { letsTalkInterest } from '@/site/Header/LetsTalk/letsTalkInterest'
import { useIntro } from '@/site/intro/useIntro'
import type { EmblemLayout } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import type { EmblemScene } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemScene'
import type { Placement } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import { EMBLEM_SLOT } from '@/home/Hero/HeroTitle/HeroEmblem/emblemSlot'
import { INTRO_STAGE } from '@/home/Hero/HeroTitle/HeroEmblem/introStage'
import { pageBox } from '@/home/Hero/HeroTitle/HeroEmblem/pageBox'
import { EMBLEM_POSTERS } from '@/home/Hero/HeroTitle/HeroEmblem/emblemPosters'
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'

type Phase = 'poster' | 'intro' | 'flat' | 'live'

type HeroEmblemProps = {
	reduceMotion: boolean
	season?: Season
	onSettling: () => void
	onSettled: () => void
	gazeTarget?: HTMLElement
	onPress?: () => void
}

type SceneLoaders = {
	onLoad: (scene: EmblemScene) => void
	onFail: () => void
}

const AVATAR_ALT = 'DaquanJ'
const POSTER_WAIT_MS = 2500

function placementOf(element: HTMLElement | null): Placement {
	if (!element) return { x: 0, y: 0, diameter: 0 }
	const { left, top, width, height } = pageBox(element)
	return { x: left + width / 2, y: top + height / 2, diameter: width }
}

function centerOf(element: HTMLElement) {
	const box = element.getBoundingClientRect()
	return { x: box.left + box.width / 2, y: box.top + box.height / 2 }
}

function useEmblemScene(
	canvas: HTMLCanvasElement | null,
	introStage: RefObject<HTMLElement | null>,
	slot: RefObject<HTMLElement | null>,
	season: Season | undefined,
	loaders: SceneLoaders,
) {
	const onLoad = useEffectEvent(loaders.onLoad)
	const onFail = useEffectEvent(loaders.onFail)

	useEffect(() => {
		if (!canvas) return
		let mounted = true
		let built: EmblemScene | undefined
		const layout: EmblemLayout = {
			viewport: () => ({
				width: window.innerWidth,
				height: window.innerHeight,
			}),
			introStart: () => placementOf(introStage.current),
			slot: () => placementOf(slot.current),
		}
		import('@/home/Hero/HeroTitle/HeroEmblem/emblemScene/createEmblemScene')
			.then(async ({ createEmblemScene }) => {
				if (!mounted) return
				const scene = await createEmblemScene(canvas, layout, season)
				if (!mounted) return scene.dispose()
				built = scene
				onLoad(scene)
			})
			.catch(() => mounted && onFail())
		return () => {
			mounted = false
			built?.dispose()
		}
	}, [canvas, introStage, slot, season])
}

function useEmblem(
	{ reduceMotion, season, onSettling, onSettled }: HeroEmblemProps,
	canvas: HTMLCanvasElement | null,
	introStage: RefObject<HTMLElement | null>,
	slot: RefObject<HTMLElement | null>,
) {
	const { isIntroComplete } = useIntro()
	const [phase, setPhase] = useState<Phase>(
		isIntroComplete ? 'flat' : 'poster',
	)
	const [scene, setScene] = useState<EmblemScene>()
	const latest = useRef({ phase, scene, posterShown: false })
	const awaitingScene = phase === 'poster' && !reduceMotion

	const enter = useCallback((next: Phase) => {
		latest.current.phase = next
		setPhase(next)
	}, [])

	const startIntro = useCallback(() => {
		const now = latest.current
		if (now.phase !== 'poster' || !now.scene || !now.posterShown) return
		const playing = now.scene.playIntro(onSettling)
		enter('intro')
		void playing.then(() => {
			enter('live')
			onSettled()
		})
	}, [enter, onSettled, onSettling])

	const onLoad = useCallback(
		(loaded: EmblemScene) => {
			latest.current.scene = loaded
			setScene(loaded)
			if (latest.current.phase !== 'flat') return startIntro()
			loaded.goLive()
			enter('live')
		},
		[enter, startIntro],
	)

	const onPosterShown = useCallback(() => {
		latest.current.posterShown = true
		startIntro()
	}, [startIntro])

	const fallBackToFlat = useCallback(() => {
		if (latest.current.phase !== 'poster') return
		enter('flat')
		onSettling()
		onSettled()
	}, [enter, onSettled, onSettling])

	useEmblemScene(canvas, introStage, slot, season, {
		onLoad,
		onFail: fallBackToFlat,
	})

	useEffect(() => {
		if (!awaitingScene) return
		const timer = window.setTimeout(fallBackToFlat, POSTER_WAIT_MS)
		return () => window.clearTimeout(timer)
	}, [fallBackToFlat, awaitingScene])

	useEffect(() => {
		if (!scene) return
		return letsTalkInterest.subscribe(() => scene.cheer())
	}, [scene])

	const [flying, setFlying] = useState(false)
	const burst = useCallback(() => {
		const landing = latest.current.scene?.burst()
		if (!landing) return
		setFlying(true)
		void landing.then(() => setFlying(false))
	}, [])

	return { phase, scene, onPosterShown, flying, burst }
}

export function HeroEmblem(props: HeroEmblemProps) {
	const introStage = useRef<HTMLDivElement>(null)
	const slot = useRef<HTMLDivElement>(null)
	const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null)
	const { phase, scene, onPosterShown, flying, burst } = useEmblem(
		props,
		canvas,
		introStage,
		slot,
	)
	const { reduceMotion, season, gazeTarget, onPress } = props
	const introPlaying = phase === 'poster' || phase === 'intro'
	const reach = introPlaying || flying ? 'viewport' : 'around'
	const posters = EMBLEM_POSTERS[season ?? 'everyday']

	useEffect(() => {
		scene?.holdGazeOn(gazeTarget && (() => centerOf(gazeTarget)))
	}, [scene, gazeTarget])

	return (
		<Box
			ref={slot}
			className={EMBLEM_SLOT.className}
			onPointerEnter={burst}
			onClick={onPress}
		>
			<ScenePoster
				src={posters.resting}
				alt={AVATAR_ALT}
				bleed={EMBLEM_SLOT.posterBleed}
				sizes={EMBLEM_SLOT.posterSizes}
				loading='eager'
				fetchPriority={reduceMotion ? 'high' : 'low'}
				shown={reduceMotion || phase === 'flat'}
			/>
			{!reduceMotion && <SceneCanvas ref={setCanvas} reach={reach} />}
			{!reduceMotion && phase === 'poster' && (
				<ViewportFrame className='z-[60]'>
					<Box ref={introStage} className={INTRO_STAGE.className}>
						<ScenePoster
							src={posters.intro}
							alt=''
							bleed={INTRO_STAGE.posterBleed}
							sizes={INTRO_STAGE.posterSizes}
							priority
							onShown={onPosterShown}
						/>
					</Box>
				</ViewportFrame>
			)}
		</Box>
	)
}
