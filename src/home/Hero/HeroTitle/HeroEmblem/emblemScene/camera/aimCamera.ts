import type { PerspectiveCamera } from 'three'
import { EYE_DISTANCE_PX } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/camera/eyeDistance'
import type { PageBox } from '@/home/Hero/HeroTitle/HeroEmblem/pageBox'

const NEAR = 1
const FAR = 4 * EYE_DISTANCE_PX

export function aimCamera(
	camera: PerspectiveCamera,
	frame: PageBox,
	x: number,
	y: number,
) {
	const toNear = NEAR / EYE_DISTANCE_PX
	const { left, top, width, height } = frame
	camera.position.set(x, y, EYE_DISTANCE_PX)
	camera.projectionMatrix.makePerspective(
		(left - x) * toNear,
		(left + width - x) * toNear,
		(-top - y) * toNear,
		(-top - height - y) * toNear,
		NEAR,
		FAR,
	)
	camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
}
