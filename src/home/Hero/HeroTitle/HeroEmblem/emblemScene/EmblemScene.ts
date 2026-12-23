import type { Scene } from 'three'
import type { PageRenderer } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/camera/PageRenderer'
import { Blinking } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/gaze/Blinking'
import { Gaze } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/gaze/Gaze'
import { PointerGust } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/gust/PointerGust'
import type {
	Medallion,
	Placement,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import type { Motion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/Motion'
import { MotionPlayer } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/MotionPlayer'
import { burstMotion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/burstMotion'
import { entranceMotion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/entranceMotion'
import { flipMotion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/flipMotion'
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
	slot: () => Placement
}

const SECONDS_BETWEEN_IDLE_FLIPS = { least: 7, most: 13 }
const WAKE_RATE_PER_SECOND = 2.5

export class EmblemScene {
	private readonly view: PageRenderer
	private readonly scene: Scene
	private readonly medallion: Medallion
	private readonly studio: Studio
	private readonly seasonDecor: Christmas | undefined
	private readonly slot: () => Placement
	private readonly gaze: Gaze
	private readonly blinking: Blinking
	private readonly loop: FrameLoop
	private readonly resizing = new ResizeObserver(() => this.redraw())
	private readonly motions = new MotionPlayer()
	private readonly pointerGust = new PointerGust()
	private live = false
	private aliveness = 0
	private secondsToFlip = 0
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
		this.slot = build.slot
		this.gaze = new Gaze(build.medallion)
		this.blinking = new Blinking(build.medallion)
		this.loop = new FrameLoop(build.view.renderer.domElement, (seconds) =>
			this.renderFrame(seconds),
		)
		window.addEventListener('pointermove', this.followPointer, {
			passive: true,
		})
		this.resizing.observe(build.view.renderer.domElement)
	}

	async playEntrance() {
		this.seasonDecor?.startSnow()
		await this.play(entranceMotion(this.medallion, this.slot))
		this.live = true
		this.seasonDecor?.settleSnow()
		this.scheduleFlip()
	}

	drawStill() {
		this.medallion.placeAtRest(this.slot())
		this.redraw()
	}

	burst() {
		return this.playIfIdle(() => burstMotion(this.medallion, this.slot))
	}

	cheer() {
		void this.playIfIdle(() =>
			flipMotion(this.medallion, this.slot, 'happy'),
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

	private redraw() {
		this.studio.follow(this.medallion)
		this.view.render(this.scene, this.medallion)
	}

	private renderFrame(seconds: number) {
		if (this.live) this.updateLive(seconds)
		if (!this.motions.step(seconds)) this.medallion.placeAtRest(this.slot())
		this.seasonDecor?.step(seconds)
		this.redraw()
	}

	private updateLive(seconds: number) {
		const waking = 1 - Math.exp(-WAKE_RATE_PER_SECOND * seconds)
		this.aliveness += (1 - this.aliveness) * waking
		this.gaze.step(seconds, this.centerOnScreen(), this.aliveness)
		this.blinking.step(seconds)
		this.secondsToFlip -= seconds
		const idle = !this.motions.playing && !this.gaze.isFixed
		if (!idle || this.secondsToFlip > 0) return
		const flip = flipMotion(this.medallion, this.slot, 'idle')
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
		this.secondsToFlip = randomBetween(least, most)
	}
}
