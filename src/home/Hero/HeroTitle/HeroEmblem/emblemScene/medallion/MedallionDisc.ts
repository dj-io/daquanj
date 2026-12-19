import {
	CylinderGeometry,
	Group,
	Mesh,
	MeshDepthMaterial,
	MeshPhysicalMaterial,
	TorusGeometry,
} from 'three'
import { PUNK_INKS } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/avatar/punkInks'
import { COIN_GRID } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/coinGrid'
import { FINISHES } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/finishes'
import { surfaceGrain } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/surfaceGrain'

const LIP = { tube: 0.28, inset: 0.3 }
const ROUND_SEGMENTS = 128
const LIP_TUBE_SEGMENTS = 16

export class MedallionDisc extends Group {
	private readonly resources: { dispose: () => void }[]

	constructor() {
		super()
		const { radius, ground, thickness } = COIN_GRID
		const body = new CylinderGeometry(
			radius,
			radius,
			thickness,
			ROUND_SEGMENTS,
		)
		// A cylinder stands on y; turn it to face the eye along z.
		body.rotateX(Math.PI / 2)
		const lip = new TorusGeometry(
			radius - LIP.inset,
			LIP.tube,
			LIP_TUBE_SEGMENTS,
			ROUND_SEGMENTS,
		)
		const grain = surfaceGrain(6)
		const face = new MeshPhysicalMaterial({
			...FINISHES.face,
			color: ground,
			bumpMap: grain,
			roughnessMap: grain,
		})
		const gold = PUNK_INKS.g.color
		const rim = new MeshPhysicalMaterial({ ...FINISHES.rim, color: gold })
		// A cylinder's material groups: its side, then its two caps.
		const parts: Mesh[] = [new Mesh(body, [rim, face, face])]
		for (const side of [1, -1]) {
			const ring = new Mesh(lip, rim)
			ring.position.z = side * COIN_GRID.face
			parts.push(ring)
		}
		// three.js casts every shadow with one shared depth material; moving it
		// between plain meshes and instanced voxels rebuilds its shader key each
		// frame.
		const depth = new MeshDepthMaterial()
		for (const part of parts) {
			part.castShadow = part.receiveShadow = true
			part.customDepthMaterial = depth
			this.add(part)
		}
		this.resources = [body, lip, face, rim, grain, depth]
	}

	dispose() {
		for (const resource of this.resources) resource.dispose()
	}
}
