import type { PerspectiveCamera } from 'three'
import type { ViewSize } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import { eyeDistance } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/camera/eyeDistance'
import type { PageBox } from '@/home/Hero/HeroTitle/HeroEmblem/pageBox'

const NEAR = 1
const FAR_IN_EYE_DISTANCES = 4

/**
 * Puts the eye straight in front of (`x`, `y`) on the page, as far off
 * as the `viewport` sets, and skews the frustum to look through `frame`,
 * where the canvas lies, so the page plane (z = 0) maps 1:1 onto it in
 * CSS pixels: the art is seen head-on wherever it sits, and the canvas
 * can move or resize without anything in the scene moving on screen.
 */
export function aimCamera(
	camera: PerspectiveCamera,
	frame: PageBox,
	viewport: ViewSize,
	x: number,
	y: number,
) {
	const distance = eyeDistance(viewport)
	const toNear = NEAR / distance
	const { left, top, width, height } = frame
	camera.position.set(x, y, distance)
	camera.projectionMatrix.makePerspective(
		(left - x) * toNear,
		(left + width - x) * toNear,
		(-top - y) * toNear,
		(-top - height - y) * toNear,
		NEAR,
		distance * FAR_IN_EYE_DISTANCES,
	)
	camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
}
