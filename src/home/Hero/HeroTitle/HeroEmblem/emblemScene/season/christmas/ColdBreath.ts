import {
	BoxGeometry,
	InstancedMesh,
	MeshPhysicalMaterial,
	Object3D,
	Vector3,
	type Scene,
} from 'three'
import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import { COIN_GRID } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/coinGrid'
import { randomBetween } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/randomBetween'

type Puff = {
	mesh: InstancedMesh
	material: MeshPhysicalMaterial
	positions: Vector3[]
	velocities: Vector3[]
	age: number
}

// In the punk's pixels and seconds. How often a breath comes; how many
// wisps it has and how they leave the mouth; warm air's lift against the
// cold air's drag; how long one lasts, and how it spreads and fades.
const EVERY = { least: 3.2, most: 5.5 }
const BREATH = { wisps: 7, forward: 9, up: 2, spread: 3 }
const AIR = { lift: 6, drag: 1.6 }
const LIFE = { seconds: 1.8, sizeFrom: 0.5, sizeTo: 1.8, opacity: 0.55 }
// The mouth, on the art's grid: between its two lip pixels, at the front.
const MOUTH = { column: 11.5, row: 14.4, z: COIN_GRID.front }

const pose = new Object3D()
const facing = new Vector3()
const origin = new Vector3()

/**
 * The punk's breath in the cold: every few seconds, while it faces the
 * page, a puff of wisps leaves its mouth, carried out by the breath and
 * up by its warmth as the cold air slows it, spreading as it thins away.
 */
export class ColdBreath {
	private readonly scene: Scene
	private readonly medallion: Medallion
	private readonly geometry = new BoxGeometry(1, 1, 1)
	private readonly mouth: Vector3
	private readonly puffs: Puff[] = []
	private nextIn = randomBetween(EVERY.least, EVERY.most)

	constructor(scene: Scene, medallion: Medallion) {
		this.scene = scene
		this.medallion = medallion
		const { center } = medallion
		this.mouth = new Vector3(
			MOUTH.column - center,
			center - MOUTH.row,
			MOUTH.z,
		)
	}

	step(seconds: number) {
		this.nextIn -= seconds
		if (this.nextIn <= 0) {
			this.nextIn = randomBetween(EVERY.least, EVERY.most)
			if (this.facingPage()) this.breathe()
		}
		for (const puff of [...this.puffs]) this.drift(puff, seconds)
	}

	dispose() {
		for (const puff of this.puffs) this.end(puff)
		this.geometry.dispose()
	}

	// Its front toward the eye: a breath behind the coin would be unseen.
	private facingPage() {
		const spin = this.medallion.spin
		spin.localToWorld(facing.set(0, 0, 1))
		spin.localToWorld(origin.set(0, 0, 0))
		return facing.z - origin.z > 0
	}

	private breathe() {
		const spin = this.medallion.spin
		const scale = this.medallion.scale.x
		this.medallion.updateMatrixWorld(true)
		const from = spin.localToWorld(this.mouth.clone())
		spin.localToWorld(facing.set(0, 0, 1))
		const out = facing.sub(spin.localToWorld(origin.set(0, 0, 0))).normalize()
		const material = new MeshPhysicalMaterial({
			color: '#ffffff',
			roughness: 1,
			transparent: true,
			opacity: LIFE.opacity,
			depthWrite: false,
		})
		const mesh = new InstancedMesh(this.geometry, material, BREATH.wisps)
		mesh.frustumCulled = false
		const { forward, up, spread } = BREATH
		const velocities = Array.from({ length: BREATH.wisps }, () =>
			out
				.clone()
				.multiplyScalar(forward)
				.add(
					new Vector3(
						randomBetween(-spread, spread),
						up + randomBetween(-spread, spread) / 2,
						0,
					),
				)
				.multiplyScalar(scale),
		)
		const positions = velocities.map(() => from.clone())
		this.scene.add(mesh)
		this.puffs.push({ mesh, material, positions, velocities, age: 0 })
	}

	private drift(puff: Puff, seconds: number) {
		puff.age += seconds
		const life = puff.age / LIFE.seconds
		if (life >= 1) return this.end(puff)
		const scale = this.medallion.scale.x
		const slowing = Math.exp(-AIR.drag * seconds)
		puff.positions.forEach((position, index) => {
			const velocity = puff.velocities[index]
			velocity.y += AIR.lift * scale * seconds
			velocity.multiplyScalar(slowing)
			position.addScaledVector(velocity, seconds)
			pose.position.copy(position)
			const size = LIFE.sizeFrom + (LIFE.sizeTo - LIFE.sizeFrom) * life
			pose.scale.setScalar(size * scale)
			pose.updateMatrix()
			puff.mesh.setMatrixAt(index, pose.matrix)
		})
		puff.mesh.instanceMatrix.needsUpdate = true
		puff.material.opacity = LIFE.opacity * (1 - life) ** 2
	}

	private end(puff: Puff) {
		puff.mesh.removeFromParent()
		puff.material.dispose()
		this.puffs.splice(this.puffs.indexOf(puff), 1)
	}
}
