'use client'

import {
	useCallback,
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
	type RefObject,
} from 'react'
import { CircleImage } from '@/ui/media/CircleImage'
import { SceneCanvas } from '@/ui/media/SceneCanvas'
import { ScenePoster } from '@/ui/media/ScenePoster'
import { ViewportFrame } from '@/ui/layout/ViewportFrame'
import { Box } from '@/ui/primitives/Box'
import { letsTalkInterest } from '@/site/Header/LetsTalk/letsTalkInterest'
import { useIntro } from '@/site/intro/useIntro'
import type { EmblemLayout } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import type { EmblemScene } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemScene'
import type { Placement } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import { INTRO_STAGE } from '@/home/Hero/HeroTitle/HeroEmblem/introStage'
import { pageBox } from '@/home/Hero/HeroTitle/HeroEmblem/pageBox'
import { EMBLEM_POSTERS } from '@/home/Hero/HeroTitle/HeroEmblem/emblemPosters'
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'

/**
 * `poster` holds the intro's prerendered first frame while three.js
 * loads; `intro` plays it; `flat` is the JPG in the slot when the scene
 * is late or can't run, until it arrives; `live` is the 3D avatar there.
 */
type Phase = 'poster' | 'intro' | 'flat' | 'live'

type HeroEmblemProps = {
	reduceMotion: boolean
	/** The season it's dressed for, if any: decided on the server. */
	season?: Season
	onSettling: () => void
	onSettled: () => void
	/** Something on the page to look at and keep looking at. */
	attend?: HTMLElement
	/** What a click on it does, if anything. */
	onPress?: () => void
}

type SceneLoaders = {
	onLoad: (scene: EmblemScene) => void
	onFail: () => void
}

const AVATAR = { src: '/images/gleam_crypto_punk.jpg', alt: 'DaquanJ' }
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

// Loads three.js and builds the scene once the canvas mounts. The loaders
// are read when called, so new ones don't rebuild the scene.
function useEmblemScene(
	canvas: HTMLCanvasElement | null,
	introStage: RefObject<HTMLElement | null>,
	slot: RefObject<HTMLElement | null>,
	season: Season | undefined,
	loaders: SceneLoaders,
) {
	const latestLoaders = useRef(loaders)
	useEffect(() => {
		latestLoaders.current = loaders
	})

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
				latestLoaders.current.onLoad(scene)
			})
			.catch(() => mounted && latestLoaders.current.onFail())
		return () => {
			mounted = false
			built?.dispose()
		}
	}, [canvas, introStage, slot, season])
}

// The intro starts once the scene is built and the poster has painted,
// so the scene takes over on the very frame the page drew.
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
		const playing = now.scene.intro(onSettling)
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
			loaded.rest()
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

	// A burst flings the pixels further out than the canvas round the slot
	// reaches: while they fly, it takes the whole window, as the intro does.
	const [flying, setFlying] = useState(false)
	const burst = useCallback(() => {
		const landing = latest.current.scene?.burst()
		if (!landing) return
		setFlying(true)
		void landing.then(() => setFlying(false))
	}, [])

	return { phase, scene, onPosterShown, flying, burst }
}

/**
 * The avatar as a live 3D medallion. The page first paints the intro's
 * opening frame; the scene takes over on that frame, assembles the
 * avatar and shrinks it into the slot, where it follows the pointer or
 * looks at what it's given to, blinks, flips, bursts on hover and cheers
 * at the invitation to talk. With reduced motion it's the flat JPG, and
 * three.js never loads.
 */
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
	const { reduceMotion, season, attend, onPress } = props
	const introPlaying = phase === 'poster' || phase === 'intro'
	const reach = introPlaying || flying ? 'viewport' : 'around'

	// Resizing a canvas clears it: render again before the browser paints.
	useLayoutEffect(() => scene?.redraw(), [reach, scene])
	useEffect(() => {
		scene?.attendTo(attend && (() => centerOf(attend)))
	}, [scene, attend])

	return (
		<Box
			ref={slot}
			className='relative h-28 w-28'
			onPointerEnter={burst}
			onClick={onPress}
		>
			<CircleImage
				src={AVATAR.src}
				alt={AVATAR.alt}
				fill
				priority={reduceMotion}
				sizes='112px'
				shown={reduceMotion || phase === 'flat'}
			/>
			{!reduceMotion && <SceneCanvas ref={setCanvas} reach={reach} />}
			{!reduceMotion && phase === 'poster' && (
				<ViewportFrame className='z-[60]'>
					<Box ref={introStage} className={INTRO_STAGE.className}>
						<ScenePoster
							src={EMBLEM_POSTERS[season ?? 'everyday']}
							onShown={onPosterShown}
						/>
					</Box>
				</ViewportFrame>
			)}
		</Box>
	)
}
