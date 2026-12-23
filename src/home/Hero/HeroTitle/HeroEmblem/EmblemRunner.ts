import type { EmblemScene } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemScene'
import type { Placement } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import { INTRO_STAGE } from '@/home/Hero/HeroTitle/HeroEmblem/introStage'
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'

type EmblemRunnerOptions = {
	slot: () => Placement
	season?: Season
	still: boolean
	isIntroOver: () => boolean
	onShrinking: () => void
	onSettled: () => void
}

type GazeTarget = () => { x: number; y: number }

export class EmblemRunner {
	private readonly canvas: HTMLCanvasElement
	private readonly options: EmblemRunnerOptions
	private scene: EmblemScene | undefined
	private gazeTarget: GazeTarget | undefined
	private disposed = false

	constructor(canvas: HTMLCanvasElement, options: EmblemRunnerOptions) {
		this.canvas = canvas
		this.options = options
		this.run().catch(() => this.showPageWithoutScene())
	}

	burst() {
		return this.scene?.burst()
	}

	cheer() {
		this.scene?.cheer()
	}

	holdGazeOn(target?: GazeTarget) {
		this.gazeTarget = target
		this.scene?.holdGazeOn(target)
	}

	dispose() {
		this.disposed = true
		this.scene?.dispose()
	}

	private async run() {
		const { createEmblemScene } = await import(
			'@/home/Hero/HeroTitle/HeroEmblem/emblemScene/createEmblemScene'
		)
		if (this.disposed) return
		const start = performance.now()
		const { slot, season } = this.options
		const layout = {
			viewport: () => ({
				width: window.innerWidth,
				height: window.innerHeight,
			}),
			introStart: INTRO_STAGE.placement,
			slot,
		}
		const scene = await createEmblemScene(this.canvas, layout, season)
		if (this.disposed) return scene.dispose()
		performance.measure('emblem:build', { start })
		this.scene = scene
		scene.holdGazeOn(this.gazeTarget)
		await this.open(scene)
	}

	private async open(scene: EmblemScene) {
		const { still, isIntroOver, onShrinking, onSettled } = this.options
		if (still) return scene.drawStill()
		if (isIntroOver()) return scene.goLive()
		const intro = scene.playIntro(onShrinking)
		performance.mark('emblem:shown')
		await intro
		onSettled()
	}

	private showPageWithoutScene() {
		if (this.disposed) return
		this.options.onShrinking()
		this.options.onSettled()
	}
}
