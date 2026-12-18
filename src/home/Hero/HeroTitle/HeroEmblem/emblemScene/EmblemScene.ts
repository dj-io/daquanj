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

export type EmblemBuild = {
	view: PageRenderer
	scene: Scene
	medallion: Medallion
	studio: Studio
	seasonDecor: Christmas | undefined
	layout: EmblemLayout
}

const SECONDS_BETWEEN_IDLE_FLIPS = { least: 7, most: 13 }
const WAKE_RATE_PER_SECOND = 2.5

export class EmblemScene {
	private readonly view: PageRenderer
	private readonly scene: Scene
	private readonly medallion: Medallion
	private readonly studio: Studio
	private readonly seasonDecor: Christmas | undefined
	private readonly layout: EmblemLayout
	private readonly gaze: Gaze
	private readonly blinking: Blinking
	private readonly loop: FrameLoop
	private readonly resizing = new ResizeObserver(() => this.redraw())
	private readonly motions = new MotionPlayer()
	private readonly pointerGust = new PointerGust()
	private live = false
	private aliveness = 0
	private nextFlipAt = 0
	private readonly followPointer = (event: PointerEvent) => {
		this.gaze.lookAt({ x: event.clientX, y: event.clientY })
		this.seasonDecor?.applyWind(this.pointerGust.gustFrom(event))
	}

	constructor(build: EmblemBuild) {
		this.view = build.view
		this.scene = build.scene
		this.medallion = build.medallion
		this.studio = build.studio
		this.seasonDecor = build.seasonDecor
		this.layout = build.layout
		this.gaze = new Gaze(build.medallion)
		this.blinking = new Blinking(build.medallion)
		this.loop = new FrameLoop(
			build.view.renderer.domElement,
			(now, seconds) => this.renderFrame(now, seconds),
			() => this.scheduleFlip(),
		)
		window.addEventListener('pointermove', this.followPointer, {
			passive: true,
		})
		this.resizing.observe(build.view.renderer.domElement)
	}

	playIntro(onShrinking: () => void) {
		return this.play(this.prepareIntro(onShrinking)).then(() => this.goLive())
	}

	renderRestingPoster() {
		this.medallion.placeAtRest(this.layout.slot())
		return this.renderPoster()
	}

	renderIntroPoster() {
		this.motions.play(this.prepareIntro(() => undefined))
		return this.renderPoster()
	}

	goLive() {
		this.live = true
		this.seasonDecor?.settleSnow()
		this.scheduleFlip()
		this.loop.start()
	}

	burst() {
		return this.playIfIdle(() => burstMotion(this.medallion, this.layout))
	}

	cheer() {
		void this.playIfIdle(() =>
			flipMotion(this.medallion, this.layout, 'happy'),
		)
	}

	holdGazeOn(target?: () => { x: number; y: number }) {
		this.gaze.fixOn(target)
		this.blinking.blink()
	}

	dispose() {
		this.loop.dispose()
		this.resizing.disconnect()
		window.removeEventListener('pointermove', this.followPointer)
		this.medallion.dispose()
		this.seasonDecor?.dispose()
		this.studio.dispose()
		this.view.dispose()
	}

	private prepareIntro(onShrinking: () => void) {
		this.seasonDecor?.startSnow()
		return introMotion(this.medallion, this.layout, onShrinking)
	}

	private redraw() {
		this.studio.follow(this.medallion)
		this.view.render(this.scene, this.medallion, this.layout.viewport())
	}

	private renderPoster() {
		this.studio.follow(this.medallion)
		const viewport = this.layout.viewport()
		return this.view.renderToPng(this.scene, this.medallion, viewport)
	}

	private renderFrame(now: number, seconds: number) {
		if (this.live) this.updateLive(now, seconds)
		if (!this.motions.step(now)) this.medallion.placeAtRest(this.layout.slot())
		this.seasonDecor?.step(seconds)
		this.redraw()
	}

	private updateLive(now: number, seconds: number) {
		const waking = 1 - Math.exp(-WAKE_RATE_PER_SECOND * seconds)
		this.aliveness += (1 - this.aliveness) * waking
		this.gaze.step(seconds, this.centerOnScreen(), this.aliveness)
		this.blinking.step(seconds)
		const idle = !this.motions.playing && !this.gaze.isFixed
		if (!idle || now < this.nextFlipAt) return
		const flip = flipMotion(this.medallion, this.layout, 'idle')
		void this.play(flip).then(() => this.scheduleFlip())
	}

	private centerOnScreen() {
		const { x, y } = this.medallion.position
		return { x: x - window.scrollX, y: -y - window.scrollY }
	}

	private play(motion: Motion) {
		const playing = this.motions.play(motion)
		this.redraw()
		this.loop.start()
		return playing
	}

	private playIfIdle(motion: () => Motion) {
		const busy = this.motions.playing || this.gaze.isFixed
		if (!this.live || busy) return undefined
		return this.play(motion())
	}

	private scheduleFlip() {
		const { least, most } = SECONDS_BETWEEN_IDLE_FLIPS
		this.nextFlipAt = performance.now() + randomBetween(least, most) * 1000
	}
}
