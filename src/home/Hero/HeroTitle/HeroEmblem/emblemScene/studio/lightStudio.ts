import {
	DirectionalLight,
	Mesh,
	PlaneGeometry,
	PMREMGenerator,
	ShadowMaterial,
	Vector3,
	type Scene,
	type WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/buildMedallion'
import { PUNK_PIXELS } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/punkPixels'

export type Studio = {
	follow: (medallion: Medallion) => void
	dispose: () => void
}

// Blurred enough that gold and lacquer reflect a room, not a mirror; dim
// enough that, with the key light, the art shows its own colours.
const ROOM = { blur: 0.04, intensity: 0.5 }
// Warm, from above, front left: it casts every shadow.
const KEY = {
	color: '#fff4e6',
	intensity: 1.1,
	direction: new Vector3(-0.5, 0.75, 0.8),
}
// From behind right, so the edges glow as the medal turns.
const RIM = {
	color: '#ffd6a0',
	intensity: 3,
	direction: new Vector3(0.8, 0.5, -0.9),
}
// Everything below scales with the medallion's radius on screen.
const IN_RADII = {
	lightDistance: 8,
	hoverAbovePage: 0.2,
	pageSize: 6,
	shadowFrame: 2.4,
	shadowNear: 1,
	shadowFar: 16,
	shadowNormalBias: 0.004,
}
const SHADOW = { opacity: 0.14, mapSize: 2048, softness: 10, bias: -0.0004 }

/**
 * A product shot's studio: a softbox room for reflections, a key light
 * for soft shadows, a rim light behind, and the page as an invisible
 * floor that only darkens where the shadow falls.
 */
export function lightStudio(renderer: WebGLRenderer, scene: Scene): Studio {
	const pmrem = new PMREMGenerator(renderer)
	const room = pmrem.fromScene(new RoomEnvironment(), ROOM.blur).texture
	pmrem.dispose()
	scene.environment = room
	scene.environmentIntensity = ROOM.intensity

	const key = new DirectionalLight(KEY.color, KEY.intensity)
	key.castShadow = true
	key.shadow.mapSize.set(SHADOW.mapSize, SHADOW.mapSize)
	key.shadow.radius = SHADOW.softness
	key.shadow.bias = SHADOW.bias
	const rim = new DirectionalLight(RIM.color, RIM.intensity)
	const page = new Mesh(
		new PlaneGeometry(1, 1),
		new ShadowMaterial({ opacity: SHADOW.opacity, depthWrite: false }),
	)
	page.receiveShadow = true
	scene.add(key, key.target, rim, rim.target, page)

	return {
		follow: ({ group }) => {
			const radius = PUNK_PIXELS.radius * group.scale.x
			const lights = [[key, KEY], [rim, RIM]] as const
			for (const [light, { direction }] of lights) {
				light.target.position.copy(group.position)
				light.position
					.copy(group.position)
					.addScaledVector(direction, radius * IN_RADII.lightDistance)
			}
			const frame = radius * IN_RADII.shadowFrame
			const shadowCamera = key.shadow.camera
			shadowCamera.left = shadowCamera.bottom = -frame
			shadowCamera.right = shadowCamera.top = frame
			shadowCamera.near = radius * IN_RADII.shadowNear
			shadowCamera.far = radius * IN_RADII.shadowFar
			shadowCamera.updateProjectionMatrix()
			key.shadow.normalBias = radius * IN_RADII.shadowNormalBias
			page.position
				.copy(group.position)
				.setZ(-radius * IN_RADII.hoverAbovePage)
			page.scale.setScalar(radius * IN_RADII.pageSize)
		},
		dispose: () => {
			room.dispose()
			key.shadow.map?.dispose()
			page.geometry.dispose()
			page.material.dispose()
		},
	}
}
