import { Scene } from 'three'
import { EmblemScene } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemScene'
import type { EmblemLayout } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import { PageRenderer } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/camera/PageRenderer'
import { Cap } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/cap/Cap'
import { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import { Christmas } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/christmas/Christmas'
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'
import { lightStudio } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/studio/lightStudio'

/**
 * Builds the scene on `canvas`, the avatar wearing its cap, or dressed
 * for `season` if there is one, yielding between steps so the page
 * stays responsive, and resolves once every shader has compiled, so no
 * frame stalls on one. Rejects when the browser has no WebGL. A
 * function, not a constructor, since a constructor can't wait.
 */
export async function createEmblemScene(
	canvas: HTMLCanvasElement,
	layout: EmblemLayout,
	season?: Season,
): Promise<EmblemScene> {
	const view = new PageRenderer(canvas)
	const scene = new Scene()
	await nextTask()
	const medallion = new Medallion()
	scene.add(medallion)
	await nextTask()
	const studio = lightStudio(view.renderer, scene)
	await nextTask()
	const dressing =
		season === 'christmas' ? new Christmas(scene, medallion) : undefined
	medallion.wear(dressing?.hat ?? new Cap())
	medallion.restAt(layout.slot())
	await view.compile(scene)
	return new EmblemScene({ view, scene, medallion, studio, dressing, layout })
}

// Yields to the browser, so it can paint and handle input between the
// steps of a long build instead of stalling on one long task.
function nextTask() {
	return new Promise<void>((resume) => setTimeout(resume, 0))
}
