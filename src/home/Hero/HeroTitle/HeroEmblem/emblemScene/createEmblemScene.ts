import {
	NeutralToneMapping,
	PCFShadowMap,
	PerspectiveCamera,
	Scene,
	Vector2,
	WebGLRenderer,
} from 'three'
import type { EmblemLayout } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import type { Motion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/Motion'
import { aimCamera } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/camera/aimCamera'
import { blinkEyes } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/gaze/blinkEyes'
import { followGaze } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/gaze/followGaze'
import { buildMedallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/buildMedallion'
import { placeMedallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/placeMedallion'
import { poseVoxels } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/poseVoxels'
import { burstMotion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/burstMotion'
import { flipMotion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/flipMotion'
import { introMotion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/introMotion'
import { lightStudio } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/studio/lightStudio'
import { randomBetween } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/randomBetween'

/**
 * The live medallion on its canvas. It renders only while the canvas is
 * on screen, and only once `intro` or `rest` has started it.
 */
export type EmblemScene = {
	/** Plays the intro from the poster's frame, then goes live. */
	intro: (onShrinking: () => void) => Promise<void>
	/** Goes live in the slot without an intro. */
	rest: () => void
	/** The hover burst; ignored unless live and idle. */
	burst: () => void
	/** A happy jump and spin; ignored unless live and idle. */
	cheer: () => void
	/** Renders now: resizing a canvas clears it. */
	redraw: () => void
	dispose: () => void
}

type Playing = { motion: Motion; startedAt: number; finish: () => void }

// Past 2x, extra pixels cost fill rate nobody can see.
const MOST_PIXEL_RATIO = 2
// After a stall or a hidden tab, motions skip ahead no more than this.
const LONGEST_FRAME_SECONDS = 1 / 20
const SECONDS_BETWEEN_IDLE_FLIPS = { least: 7, most: 13 }
const WAKE_RATE = 2.5

/**
 * Builds the scene on `canvas`, yielding between steps so the page stays
 * responsive, and resolves once every shader has compiled, so no frame
 * stalls on one. Rejects when the browser has no WebGL.
 */
export async function createEmblemScene(
	canvas: HTMLCanvasElement,
	layout: EmblemLayout,
): Promise<EmblemScene> {
	const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, MOST_PIXEL_RATIO))
	renderer.toneMapping = NeutralToneMapping
	renderer.shadowMap.enabled = true
	renderer.shadowMap.type = PCFShadowMap
	const scene = new Scene()
	const camera = new PerspectiveCamera()
	await nextTask()
	const medallion = buildMedallion()
	scene.add(medallion.group)
	await nextTask()
	const studio = lightStudio(renderer, scene)
	await nextTask()
	const gaze = followGaze()
	const blink = blinkEyes()

	const canvasSize = new Vector2()
	let playing: Playing | undefined
	let started = false
	let live = false
	let aliveness = 0
	let nextFlipAt = 0
	let onScreen = true
	let frameRequest = 0
	let lastFrameAt = 0

	function render() {
		const width = canvas.clientWidth
		const height = canvas.clientHeight
		renderer.getSize(canvasSize)
		if (canvasSize.x !== width || canvasSize.y !== height) {
			renderer.setSize(width, height, false)
		}
		studio.follow(medallion)
		const { x, y } = medallion.group.position
		aimCamera(camera, { width, height }, x, y)
		renderer.render(scene, camera)
	}

	function onFrame(now: number) {
		const elapsed = (now - lastFrameAt) / 1000
		const seconds = Math.min(LONGEST_FRAME_SECONDS, elapsed)
		lastFrameAt = now
		if (live) liveFrame(now, seconds)
		if (playing) advance(playing, now)
		else holdStill()
		render()
		frameRequest = onScreen ? requestAnimationFrame(onFrame) : 0
	}

	function liveFrame(now: number, seconds: number) {
		aliveness += (1 - aliveness) * (1 - Math.exp(-WAKE_RATE * seconds))
		gaze.update(seconds, medallion, centerOnScreen(), aliveness)
		blink(seconds, medallion)
		if (!playing && now >= nextFlipAt) {
			void play(flipMotion(medallion, layout, 'idle')).then(scheduleFlip)
		}
	}

	function advance({ motion, startedAt, finish }: Playing, now: number) {
		if (motion((now - startedAt) / 1000)) return
		playing = undefined
		finish()
	}

	function holdStill() {
		placeMedallion(medallion, layout.slot())
		medallion.spin.rotation.set(0, 0, 0)
		medallion.disc.scale.setScalar(1)
		poseVoxels(medallion)
	}

	function centerOnScreen() {
		const box = canvas.getBoundingClientRect()
		const { x, y } = medallion.group.position
		return { x: box.left + x, y: box.top - y }
	}

	// Renders the motion's first frame at once, so whatever the page shows
	// in its place can hand over on the same frame.
	function play(motion: Motion) {
		return new Promise<void>((finish) => {
			playing = { motion, startedAt: performance.now(), finish }
			motion(0)
			render()
			startLoop()
		})
	}

	function startLoop() {
		started = true
		if (frameRequest || !onScreen) return
		lastFrameAt = performance.now()
		frameRequest = requestAnimationFrame(onFrame)
	}

	function scheduleFlip() {
		const { least, most } = SECONDS_BETWEEN_IDLE_FLIPS
		nextFlipAt = performance.now() + randomBetween(least, most) * 1000
	}

	function goLive() {
		live = true
		scheduleFlip()
		startLoop()
	}

	function playIfIdle(motion: () => Motion) {
		if (live && !playing) void play(motion())
	}

	holdStill()
	await renderer.compileAsync(scene, camera)

	const followPointer = (event: PointerEvent) =>
		gaze.lookAt({ x: event.clientX, y: event.clientY })
	window.addEventListener('pointermove', followPointer, { passive: true })
	const visibility = new IntersectionObserver(([entry]) => {
		onScreen = entry.isIntersecting
		if (!onScreen || !started) return
		scheduleFlip()
		startLoop()
	})
	visibility.observe(canvas)

	return {
		intro: (onShrinking) =>
			play(introMotion(medallion, layout, onShrinking)).then(goLive),
		rest: goLive,
		burst: () => playIfIdle(() => burstMotion(medallion, layout)),
		cheer: () => playIfIdle(() => flipMotion(medallion, layout, 'happy')),
		redraw: render,
		dispose: () => {
			cancelAnimationFrame(frameRequest)
			window.removeEventListener('pointermove', followPointer)
			visibility.disconnect()
			medallion.dispose()
			studio.dispose()
			renderer.dispose()
		},
	}
}

// Yields to the browser, so it can paint and handle input between the
// steps of a long build instead of stalling on one long task.
function nextTask() {
	return new Promise<void>((resume) => setTimeout(resume, 0))
}
