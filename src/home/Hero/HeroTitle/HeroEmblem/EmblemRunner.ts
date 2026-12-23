import { createEmblemScene } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/createEmblemScene'
import type { EmblemScene } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemScene'
import type { Placement } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'

type EmblemRunnerOptions = {
	slot: () => Placement
	season?: Season
	onShown: () => void
	onSettled: () => void
}

type GazeTarget = () => { x: number; y: number }

export class EmblemRunner {
	private scene: EmblemScene | undefined
	private gazeTarget: GazeTarget | undefined
	private disposed = false

	constructor(canvas: HTMLCanvasElement, options: EmblemRunnerOptions) {
		void this.run(canvas, options)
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

	private async run(
		canvas: HTMLCanvasElement,
		{ slot, season, onShown, onSettled }: EmblemRunnerOptions,
	) {
		const start = performance.now()
		const scene = await createEmblemScene(canvas, slot, season)
		if (this.disposed) return scene.dispose()
		performance.measure('emblem:build', { start })
		this.scene = scene
		scene.holdGazeOn(this.gazeTarget)
		const entrance = scene.playEntrance()
		performance.mark('emblem:shown')
		onShown()
		await entrance
		onSettled()
	}
}
