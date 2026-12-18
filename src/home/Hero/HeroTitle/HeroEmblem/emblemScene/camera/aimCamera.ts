import type { PerspectiveCamera } from 'three'
import type { ViewSize } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import { eyeDistance } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/camera/eyeDistance'
import type { PageBox } from '@/home/Hero/HeroTitle/HeroEmblem/pageBox'

const NEAR = 1
const FAR_IN_EYE_DISTANCES = 4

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
