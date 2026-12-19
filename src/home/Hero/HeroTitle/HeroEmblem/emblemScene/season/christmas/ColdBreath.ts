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

const EVERY = { least: 3.2, most: 5.5 }
const BREATH = { wisps: 7, forward: 9, up: 2, spread: 3 }
const AIR = { lift: 6, drag: 1.6 }
const LIFE = { seconds: 1.8, sizeFrom: 0.5, sizeTo: 1.8, opacity: 0.55 }
const MOUTH = { column: 11.5, row: 14.4, z: COIN_GRID.front }
const VAPOR = {
	color: '#ffffff',
	roughness: 1,
	transparent: true,
	opacity: LIFE.opacity,
	depthWrite: false,
}

const pose = new Object3D()
const facing = new Vector3()
const origin = new Vector3()
const mouthOnPage = new Vector3()
const stray = new Vector3()

function wispVectors() {
	return Array.from({ length: BREATH.wisps }, () => new Vector3())
}

export class ColdBreath {
	private readonly medallion: Medallion
	private readonly geometry = new BoxGeometry(1, 1, 1)
	private readonly material = new MeshPhysicalMaterial(VAPOR)
	private readonly puff: InstancedMesh
	private readonly mouth: Vector3
	private readonly positions = wispVectors()
	private readonly velocities = wispVectors()
	private age = 0
	private nextIn = randomBetween(EVERY.least, EVERY.most)

	constructor(scene: Scene, medallion: Medallion) {
		this.medallion = medallion
		this.puff = new InstancedMesh(this.geometry, this.material, BREATH.wisps)
		this.puff.frustumCulled = false
		this.puff.count = 0
		scene.add(this.puff)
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
			if (this.isFacingViewer()) this.breathe()
		}
		if (this.puff.count) this.drift(seconds)
	}

	dispose() {
		this.puff.removeFromParent()
		this.puff.dispose()
		this.geometry.dispose()
		this.material.dispose()
	}

	private isFacingViewer() {
		const spin = this.medallion.spin
		spin.localToWorld(facing.set(0, 0, 1))
		spin.localToWorld(origin.set(0, 0, 0))
		return facing.z - origin.z > 0
	}

	private breathe() {
		const spin = this.medallion.spin
		const scale = this.medallion.scale.x
		this.medallion.updateMatrixWorld(true)
		const from = spin.localToWorld(mouthOnPage.copy(this.mouth))
		spin.localToWorld(facing.set(0, 0, 1))
		const out = facing.sub(spin.localToWorld(origin.set(0, 0, 0))).normalize()
		const { forward, up, spread } = BREATH
		for (let wisp = 0; wisp < BREATH.wisps; wisp++) {
			stray.set(
				randomBetween(-spread, spread),
				up + randomBetween(-spread, spread) / 2,
				0,
			)
			this.velocities[wisp]
				.copy(out)
				.multiplyScalar(forward)
				.add(stray)
				.multiplyScalar(scale)
			this.positions[wisp].copy(from)
		}
		this.age = 0
		this.puff.count = BREATH.wisps
	}

	private drift(seconds: number) {
		this.age += seconds
		const life = this.age / LIFE.seconds
		if (life >= 1) {
			this.puff.count = 0
			return
		}
		const scale = this.medallion.scale.x
		const slowing = Math.exp(-AIR.drag * seconds)
		const size = LIFE.sizeFrom + (LIFE.sizeTo - LIFE.sizeFrom) * life
		for (let wisp = 0; wisp < BREATH.wisps; wisp++) {
			const position = this.positions[wisp]
			const velocity = this.velocities[wisp]
			velocity.y += AIR.lift * scale * seconds
			velocity.multiplyScalar(slowing)
			position.addScaledVector(velocity, seconds)
			pose.position.copy(position)
			pose.scale.setScalar(size * scale)
			pose.updateMatrix()
			this.puff.setMatrixAt(wisp, pose.matrix)
		}
		this.puff.instanceMatrix.needsUpdate = true
		this.material.opacity = LIFE.opacity * (1 - life) ** 2
	}
}
