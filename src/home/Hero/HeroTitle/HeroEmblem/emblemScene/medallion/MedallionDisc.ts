import {
	CylinderGeometry,
	Group,
	Mesh,
	MeshPhysicalMaterial,
	TorusGeometry,
} from 'three'
import { PUNK_INKS } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/avatar/punkInks'
import { COIN_GRID } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/coinGrid'
import { FINISHES } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/finishes'
import { surfaceGrain } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/surfaceGrain'

// In pixels of the art: the gold lip round each face, a tube set in from
// the edge.
const LIP = { tube: 0.28, inset: 0.3 }
const ROUND_SEGMENTS = 128
const LIP_TUBE_SEGMENTS = 16

/**
 * The coin itself: a grey disc, its faces powder-coated with a fine
 * grain, its edge and the lip round each face polished gold, the gold
 * of the punk's chain.
 */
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
		for (const part of parts) {
			part.castShadow = part.receiveShadow = true
			this.add(part)
		}
		this.resources = [body, lip, face, rim, grain]
	}

	dispose() {
		for (const resource of this.resources) resource.dispose()
	}
}
