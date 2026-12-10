import type { PerspectiveCamera } from 'three'
import type { ViewSize } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import { eyeDistance } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/camera/eyeDistance'

const NEAR = 1
const FAR_IN_EYE_DISTANCES = 4

/**
 * Puts the eye straight in front of (`x`, `y`) and skews the frustum so
 * the page plane (z = 0) still maps 1:1 onto the viewport in CSS pixels:
 * the art is seen head-on wherever it sits on screen.
 */
export function aimCamera(
	camera: PerspectiveCamera,
	viewport: ViewSize,
	x: number,
	y: number,
) {
	const distance = eyeDistance(viewport)
	const toNear = NEAR / distance
	camera.position.set(x, y, distance)
	camera.projectionMatrix.makePerspective(
		-x * toNear,
		(viewport.width - x) * toNear,
		-y * toNear,
		(-viewport.height - y) * toNear,
		NEAR,
		distance * FAR_IN_EYE_DISTANCES,
	)
	camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
}
