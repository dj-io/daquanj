import type { Scene } from 'three'
import type { EmblemLayout } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import type { PageRenderer } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/camera/PageRenderer'
import { Blinking } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/gaze/Blinking'
import { Gaze } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/gaze/Gaze'
import { PointerGust } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/gust/PointerGust'
import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import type { Motion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/Motion'
import { MotionPlayer } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/MotionPlayer'
import { burstMotion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/burstMotion'
import { flipMotion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/flipMotion'
import { introMotion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/introMotion'
import { randomBetween } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/randomBetween'
import type { Christmas } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/christmas/Christmas'
import type { Studio } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/studio/lightStudio'
import { FrameLoop } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/timing/FrameLoop'

/** What `createEmblemScene` builds the scene from, and where it lays it. */
export type EmblemBuild = {
	view: PageRenderer
	scene: Scene
	medallion: Medallion
	studio: Studio
	/** What the medallion's dressed in for the season, if anything. */
	dressing: Christmas | undefined
	layout: EmblemLayout
}

const SECONDS_BETWEEN_IDLE_FLIPS = { least: 7, most: 13 }
// How fast it wakes from the still art once live, a share a second.
const WAKE_RATE = 2.5

/**
 * The live medallion on its canvas, as the page drives it. It renders
 * only while the canvas is on screen, and only once `intro` or `rest`
 * has started it. Live, it wakes, follows the pointer or looks at what
 * it's given, blinks, and flips now and then; on cue it bursts or
 * cheers.
 */
export class EmblemScene {
	private readonly view: PageRenderer
	private readonly scene: Scene
	private readonly medallion: Medallion
	private readonly studio: Studio
	private readonly dressing: Christmas | undefined
	private readonly layout: EmblemLayout
	private readonly gaze: Gaze
	private readonly blinking: Blinking
	private readonly loop: FrameLoop
	private readonly motions = new MotionPlayer()
	private readonly pointerGust = new PointerGust()
	private live = false
	/** How awake it is: 0 the still art, 1 fully. */
	private aliveness = 0
	private nextFlipAt = 0
	// An arrow, so it keeps `this` as the window calls it.
	private readonly followPointer = (event: PointerEvent) => {
		this.gaze.lookAt({ x: event.clientX, y: event.clientY })
		this.dressing?.blow(this.pointerGust.from(event))
	}

	constructor(build: EmblemBuild) {
		this.view = build.view
		this.scene = build.scene
		this.medallion = build.medallion
		this.studio = build.studio
		this.dressing = build.dressing
		this.layout = build.layout
		this.gaze = new Gaze(build.medallion)
		this.blinking = new Blinking(build.medallion)
		this.loop = new FrameLoop(
			build.view.renderer.domElement,
			(now, seconds) => this.frame(now, seconds),
			() => this.scheduleFlip(),
		)
		window.addEventListener('pointermove', this.followPointer, {
			passive: true,
		})
	}

	/**
	 * Plays the intro from the poster's frame, then goes live.
	 * `onShrinking` fires as it starts shrinking into the slot.
	 */
	intro(onShrinking: () => void) {
		this.dressing?.start()
		const motion = introMotion(this.medallion, this.layout, onShrinking)
		return this.play(motion).then(() => this.rest())
	}

	/** Goes live in the slot, without an intro. */
	rest() {
		this.live = true
		this.dressing?.settle()
		this.scheduleFlip()
		this.loop.start()
	}

	/**
	 * The hover burst, if it plays: only when live and idle. Resolves once
	 * its pixels are all home.
	 */
	burst() {
		return this.playIfIdle(() => burstMotion(this.medallion, this.layout))
	}

	/** A happy jump and spin; ignored unless live and idle. */
	cheer() {
		void this.playIfIdle(() =>
			flipMotion(this.medallion, this.layout, 'happy'),
		)
	}

	/**
	 * Looks at where `target` says on the page, with a blink, and keeps
	 * looking there, still, until given none.
	 */
	attendTo(target?: () => { x: number; y: number }) {
		this.gaze.attend(target)
		this.blinking.blink()
	}

	/** Renders now: resizing a canvas clears it. */
	redraw() {
		this.studio.follow(this.medallion)
		this.view.render(this.scene, this.medallion, this.layout.viewport())
	}

	dispose() {
		this.loop.dispose()
		window.removeEventListener('pointermove', this.followPointer)
		this.medallion.dispose()
		this.dressing?.dispose()
		this.studio.dispose()
		this.view.dispose()
	}

	// Wakes and moves it while live, plays its motion or rests it in the
	// slot, steps what it's dressed in, and draws it.
	private frame(now: number, seconds: number) {
		if (this.live) this.liveFrame(now, seconds)
		if (!this.motions.step(now)) this.medallion.restAt(this.layout.slot())
		this.dressing?.step(seconds)
		this.redraw()
	}

	private liveFrame(now: number, seconds: number) {
		const waking = 1 - Math.exp(-WAKE_RATE * seconds)
		this.aliveness += (1 - this.aliveness) * waking
		this.gaze.step(seconds, this.centerOnScreen(), this.aliveness)
		this.blinking.step(seconds)
		const idle = !this.motions.playing && !this.gaze.attending
		if (!idle || now < this.nextFlipAt) return
		const flip = flipMotion(this.medallion, this.layout, 'idle')
		void this.play(flip).then(() => this.scheduleFlip())
	}

	private centerOnScreen() {
		const { x, y } = this.medallion.position
		return { x: x - window.scrollX, y: -y - window.scrollY }
	}

	// Draws the motion's first frame at once, so whatever the page shows
	// in its place can hand over on the same frame.
	private play(motion: Motion) {
		const playing = this.motions.play(motion)
		this.redraw()
		this.loop.start()
		return playing
	}

	private playIfIdle(motion: () => Motion) {
		const busy = this.motions.playing || this.gaze.attending
		if (!this.live || busy) return undefined
		return this.play(motion())
	}

	private scheduleFlip() {
		const { least, most } = SECONDS_BETWEEN_IDLE_FLIPS
		this.nextFlipAt = performance.now() + randomBetween(least, most) * 1000
	}
}
