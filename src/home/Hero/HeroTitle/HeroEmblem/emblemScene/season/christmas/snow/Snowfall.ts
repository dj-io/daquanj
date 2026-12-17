import {
	InstancedMesh,
	MeshPhysicalMaterial,
	Object3D,
	Vector3,
	type Scene,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { Gust } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/gust/Gust'
import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import { randomBetween } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/randomBetween'
import { seededRandom } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/seededRandom'
import {
	Flake,
	type FlurryCoin,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/christmas/snow/Flake'
import type {
	SnowLedge,
	snowLedges,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/christmas/snow/snowLedges'

// In the punk's pixels and seconds. Flakes: how many fall at most, how
// often one starts, how big; gravity against the air's drag, which sets
// how fast they fall; and how they sway.
const FLAKES = { most: 180, perSecond: 14, size: 0.55, softness: 0.35 }
const AIR = { gravity: 40, drag: 2.5, swaySpeed: 5 }
// Snow is ice, and translucent: light scattered through it lifts its
// shaded side to a pale blue rather than letting it go dark, so it reads
// as snow on a light page as on a dark one.
const SNOW = {
	color: '#ffffff',
	roughness: 0.8,
	sheen: 0.6,
	sheenColor: '#e3edff',
	emissive: '#d6e1f0',
	emissiveIntensity: 0.5,
	envMapIntensity: 0.7,
}
// Snow thrown off falls as a clump: heavier, with less drag.
const CLUMP = { gravity: 220, drag: 0.6 }
// Wind: how far round the pointer it reaches, in diameters, how much of
// the pointer's speed it lends a flake, and how fast a gust dies away.
const WIND = { reach: 1.2, share: 0.6, decay: 4 }
// How hard snow grips where it lands: spun faster than this pulls it,
// ω²r, it's thrown off.
const GRIP = 2400
const LAYER = 0.5
// Each layer that settles is a soft mound, in pixels: a touch wider than
// the pixel it lies on, so it runs into its neighbours; narrower the
// higher it's piled; puffed up a little; and each a little off true,
// drifted, turned and tipped, as snow lies.
const MOUND = {
	width: 1.15,
	taper: 0.18,
	puff: 1.15,
	drift: 0.15,
	turn: 0.3,
	tip: 0.12,
}

const pose = new Object3D()
const local = new Vector3()
const before = new Vector3()
const fling = new Vector3()

// Into `out`: the middle of the `layer`th mound on `ledge`, in the
// medallion's pixels.
function moundCentre(ledge: SnowLedge, layer: number, out: Vector3) {
	return out.set(
		ledge.x,
		ledge.top + (layer + 0.5) * LAYER,
		(ledge.near + ledge.far) / 2,
	)
}

// Into `pose`: the `layer`th mound on the `index`th ledge, the same
// every time it's drawn, as its own seed says.
function poseMound(ledge: SnowLedge, index: number, layer: number) {
	const random = seededRandom(index * 31 + layer)
	const off = (most: number) => random(-most, most)
	moundCentre(ledge, layer, pose.position).x += off(MOUND.drift)
	pose.rotation.set(0, off(MOUND.turn), off(MOUND.tip))
	pose.scale.set(
		MOUND.width - layer * MOUND.taper,
		LAYER * MOUND.puff,
		ledge.far - ledge.near,
	)
	pose.updateMatrix()
	return pose.matrix
}

/**
 * A flurry of snow round the medallion, settling where it lands and
 * piling up for as long as the visit lasts. Flakes start over the coin
 * and fall against the air's drag, swaying, blown about by the
 * pointer's gusts, each melting away once it's fallen past the coin as
 * far as its own reach, a few on into the hero below. One that crosses a ledge,
 * the rim's top or a pixel's, settles on it, up to as many layers as the
 * ledge holds. When the medallion spins, snow far enough from its axis
 * that the spin pulls harder than it grips flies off along the spin.
 */
export class Snowfall {
	private readonly medallion: Medallion
	private readonly ledges: SnowLedge[]
	private readonly byColumn: Map<number, number[]>
	private readonly column: (x: number) => number
	private readonly layers: Uint8Array
	private readonly flakes: InstancedMesh
	private readonly settled: InstancedMesh
	private readonly material: MeshPhysicalMaterial
	/** A soft, rounded clump, no edge to catch: falling, or settled. */
	private readonly clump = new RoundedBoxGeometry(1, 1, 1, 2, FLAKES.softness)
	private readonly falling: Flake[] = []
	private gust: Gust = { x: 0, y: 0, vx: 0, vy: 0 }
	private settling = false
	private due = 0
	private elapsed = 0
	private lastTurn = 0

	constructor(
		scene: Scene,
		medallion: Medallion,
		{ ledges, byColumn, column }: ReturnType<typeof snowLedges>,
	) {
		this.medallion = medallion
		this.ledges = ledges
		this.byColumn = byColumn
		this.column = column
		this.layers = new Uint8Array(ledges.length)
		this.material = new MeshPhysicalMaterial(SNOW)
		this.flakes = new InstancedMesh(this.clump, this.material, FLAKES.most)
		this.flakes.frustumCulled = false
		this.flakes.count = 0
		scene.add(this.flakes)
		const most = ledges.reduce((sum, ledge) => sum + ledge.most, 0)
		this.settled = new InstancedMesh(this.clump, this.material, most)
		this.settled.frustumCulled = false
		this.settled.receiveShadow = true
		this.settled.count = 0
		medallion.spin.add(this.settled)
		this.lastTurn = medallion.spin.rotation.y
	}

	/**
	 * Lets flakes settle where they land from now on: until the medallion
	 * is at rest, its pixels aren't where its ledges are.
	 */
	settle() {
		this.settling = true
	}

	/** Air moving past where the pointer is, carrying flakes near it. */
	blow(gust: Gust) {
		this.gust = gust
	}

	step(seconds: number) {
		this.elapsed += seconds
		this.medallion.updateMatrixWorld(true)
		const scale = this.medallion.scale.x
		this.spawn(seconds, scale)
		this.fall(seconds, scale)
		this.shakeOff(seconds, scale)
		if (this.medallion.scattered) this.dropFromPixels()
		this.drawFlakes(scale)
		const fade = Math.exp(-WIND.decay * seconds)
		this.gust.vx *= fade
		this.gust.vy *= fade
	}

	dispose() {
		this.flakes.removeFromParent()
		this.settled.removeFromParent()
		this.clump.dispose()
		this.material.dispose()
	}

	// The coin the flurry falls round, as it is now.
	private coin(): FlurryCoin {
		const { x, y } = this.medallion.position
		return { x, y, diameter: 2 * this.medallion.radiusOnPage }
	}

	private spawn(seconds: number, scale: number) {
		this.due += seconds * FLAKES.perSecond
		const coin = this.coin()
		while (this.due >= 1 && this.falling.length < FLAKES.most) {
			this.due -= 1
			this.falling.push(Flake.over(coin, scale))
		}
		this.due = Math.min(this.due, 1)
	}

	private fall(seconds: number, scale: number) {
		const coin = this.coin()
		const reach = WIND.reach * coin.diameter
		for (let index = this.falling.length - 1; index >= 0; index--) {
			const flake = this.falling[index]
			const { position, velocity } = flake
			const { gravity, drag } = flake.clump ? CLUMP : AIR
			velocity.y -= gravity * scale * seconds
			const { x, y } = this.gust
			const near = Math.hypot(position.x - x, position.y - y)
			const blown = Math.max(0, 1 - near / reach) * WIND.share
			velocity.x += this.gust.vx * blown * drag * seconds
			velocity.y += this.gust.vy * blown * drag * seconds
			velocity.multiplyScalar(Math.exp(-drag * seconds))
			const sway = flake.clump
				? 0
				: Math.sin(this.elapsed * 1.3 + flake.sway) * AIR.swaySpeed
			before.copy(position)
			position.addScaledVector(velocity, seconds)
			position.x += sway * scale * seconds
			flake.age(seconds, coin)
			const landed = this.settling && this.settles(before, position)
			if (landed || flake.gone) this.falling.splice(index, 1)
		}
	}

	// Lands a flake on a ledge it fell through this step, if it has room.
	private settles(from: Vector3, to: Vector3) {
		const spin = this.medallion.spin
		const above = spin.worldToLocal(local.copy(from)).y
		const now = spin.worldToLocal(local.copy(to))
		for (const index of this.byColumn.get(this.column(now.x)) ?? []) {
			const ledge = this.ledges[index]
			if (now.z < ledge.near || now.z > ledge.far) continue
			if (this.layers[index] >= ledge.most) continue
			const surface = ledge.top + this.layers[index] * LAYER
			if (above < surface || now.y > surface) continue
			this.layers[index]++
			this.drawSettled()
			return true
		}
		return false
	}

	// The pixels it rested on are knocked out from under it: it falls.
	private dropFromPixels() {
		let dropped = false
		this.ledges.forEach((ledge, index) => {
			if (ledge.on !== 'pixel' || !this.layers[index]) return
			for (let layer = 0; layer < this.layers[index]; layer++) {
				this.throwLayer(ledge, layer, 0, this.medallion.scale.x)
			}
			this.layers[index] = 0
			dropped = true
		})
		if (dropped) this.drawSettled()
	}

	// Spun faster than snow grips, ω²r, a pile flies off along the spin.
	private shakeOff(seconds: number, scale: number) {
		const spin = this.medallion.spin
		const turn = spin.rotation.y
		const omega = (turn - this.lastTurn) / Math.max(seconds, 1e-3)
		this.lastTurn = turn
		if (omega * omega * this.medallion.radius < GRIP) return
		let shed = false
		this.ledges.forEach((ledge, index) => {
			const radius = Math.hypot(ledge.x, (ledge.near + ledge.far) / 2)
			if (!this.layers[index] || omega * omega * radius < GRIP) return
			for (let layer = 0; layer < this.layers[index]; layer++) {
				this.throwLayer(ledge, layer, omega, scale)
			}
			this.layers[index] = 0
			shed = true
		})
		if (shed) this.drawSettled()
	}

	// One layer of a pile, thrown along the spin's tangent at ω × r: where
	// it would be a moment on, less where it is, over that moment, brings
	// the spin's velocity out into the scene.
	private throwLayer(
		ledge: SnowLedge,
		layer: number,
		omega: number,
		scale: number,
	) {
		const centre = moundCentre(ledge, layer, new Vector3())
		const { x, y, z } = centre
		const spin = this.medallion.spin
		const at = spin.localToWorld(centre)
		const moment = 0.01
		spin.localToWorld(
			fling.set(x + omega * z * moment, y, z - omega * x * moment),
		)
		const velocity = fling.sub(at).divideScalar(moment).clone()
		velocity.y += randomBetween(4, 12) * scale
		this.falling.push(Flake.thrown(at, velocity))
	}

	private drawFlakes(scale: number) {
		this.falling.forEach((flake, index) => {
			const size = FLAKES.size * scale * (flake.clump ? 1.4 : 1)
			pose.position.copy(flake.position)
			pose.quaternion.copy(flake.turned)
			pose.scale.setScalar(size * flake.share)
			pose.updateMatrix()
			this.flakes.setMatrixAt(index, pose.matrix)
		})
		this.flakes.count = this.falling.length
		this.flakes.instanceMatrix.needsUpdate = true
	}

	private drawSettled() {
		let slot = 0
		this.ledges.forEach((ledge, index) => {
			for (let layer = 0; layer < this.layers[index]; layer++) {
				this.settled.setMatrixAt(slot++, poseMound(ledge, index, layer))
			}
		})
		this.settled.count = slot
		this.settled.instanceMatrix.needsUpdate = true
	}
}
