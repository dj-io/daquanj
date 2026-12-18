import { Scene } from 'three'
import { EmblemScene } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemScene'
import type { EmblemLayout } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import { PageRenderer } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/camera/PageRenderer'
import { Cap } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/cap/Cap'
import { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import { Christmas } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/christmas/Christmas'
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'
import { lightStudio } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/studio/lightStudio'

// Yields between build steps so the page stays responsive, and resolves only
// once every shader has compiled, so no frame stalls on one. Rejects when WebGL
// is unavailable. A function rather than a constructor, because construction
// has to await.
export async function createEmblemScene(
	canvas: HTMLCanvasElement,
	layout: EmblemLayout,
	season?: Season,
): Promise<EmblemScene> {
	const view = new PageRenderer(canvas)
	const scene = new Scene()
	await yieldToBrowser()
	const medallion = new Medallion()
	scene.add(medallion)
	await yieldToBrowser()
	const studio = lightStudio(view.renderer, scene)
	await yieldToBrowser()
	const seasonDecor =
		season === 'christmas' ? new Christmas(scene, medallion) : undefined
	medallion.addLayer(seasonDecor?.hat ?? new Cap())
	medallion.placeAtRest(layout.slot())
	await view.compile(scene)
	return new EmblemScene({
		view,
		scene,
		medallion,
		studio,
		seasonDecor,
		layout,
	})
}

function yieldToBrowser() {
	return new Promise<void>((resume) => setTimeout(resume, 0))
}
