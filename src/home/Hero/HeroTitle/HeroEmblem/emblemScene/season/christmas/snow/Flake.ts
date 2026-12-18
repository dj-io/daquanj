import { Quaternion, Vector3 } from 'three'
import { randomBetween } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/randomBetween'

// Scene units, y up.
export type FlurryCoin = { x: number; y: number; diameter: number }

// In coin diameters.
type Reach = { below: number; aside: number }

// Start positions in coin diameters from its centre: above it, staggered so no
// line shows where flakes appear, and mostly over the coin, fewer out to the
// sides. Most start near the coin's depth (art pixels), where they can land on
// it; the rest far in front or behind, for depth.
const START = {
	above: { least: 0.75, most: 1.35 },
	across: 0.95,
	nearShare: 0.8,
	near: { least: -1.4, most: 1.6 },
	far: { least: -25, most: 35 },
}
// How far below the coin's centre a flake falls before melting: mostly just
// past its bottom edge, with a long tail made by raising a random share to
// `skew`; and how far it can drift sideways, blown or left behind as the coin
// moves.
const REACH = {
	below: { least: 0.55, tail: 1.75, skew: 2.5 },
	aside: { least: 1.15, most: 1.6 },
}
// Snow thrown off the coin flies further before melting.
const THROWN: Reach = { below: 2, aside: 2 }
// Radians per second, each about its own axis, so no two catch the light alike.
const TUMBLE = { least: 0.6, most: 2.2 }
const MELT_SECONDS = 0.4

const turning = new Quaternion()

// The sum of two random shares peaks in the middle.
function centerWeighted(spread: number) {
	return (Math.random() + Math.random() - 1) * spread
}

// Melts once it has fallen or drifted past its own reach, so the edge of the
// snow is ragged, never a line.
export class Flake {
	readonly position: Vector3
	readonly velocity: Vector3
	readonly clump: boolean
	// Starting phase of its sway, in radians.
	readonly sway: number
	readonly turned = new Quaternion().random()
	private readonly reach: Reach
	private readonly tumbleAxis = new Vector3().randomDirection()
	private readonly tumbleRate = randomBetween(TUMBLE.least, TUMBLE.most)
	// 0 not grown in yet or melted, 1 full size.
	private amount: number
	private melting = false

	private constructor(
		position: Vector3,
		velocity: Vector3,
		clump: boolean,
		reach: Reach,
	) {
		this.position = position
		this.velocity = velocity
		this.clump = clump
		this.reach = reach
		this.sway = clump ? 0 : randomBetween(0, 2 * Math.PI)
		this.amount = clump ? 1 : 0
	}

	// `scale` is CSS pixels per art pixel.
	static spawnAbove({ x, y, diameter }: FlurryCoin, scale: number) {
		const depth = Math.random() < START.nearShare ? START.near : START.far
		const { above, across } = START
		const { below, aside } = REACH
		return new Flake(
			new Vector3(
				x + centerWeighted(across) * diameter,
				y + randomBetween(above.least, above.most) * diameter,
				randomBetween(depth.least, depth.most) * scale,
			),
			new Vector3(),
			false,
			{
				below: below.least + below.tail * Math.random() ** below.skew,
				aside: randomBetween(aside.least, aside.most),
			},
		)
	}

	static fromThrow(at: Vector3, velocity: Vector3) {
		return new Flake(at, velocity, true, THROWN)
	}

	// Eases in and out (smoothstep).
	get visibleScale() {
		return this.amount * this.amount * (3 - 2 * this.amount)
	}

	get gone() {
		return this.melting && this.amount === 0
	}

	// Once past its reach it melts for good.
	advance(seconds: number, { x, y, diameter }: FlurryCoin) {
		turning.setFromAxisAngle(this.tumbleAxis, this.tumbleRate * seconds)
		this.turned.premultiply(turning)
		const { below, aside } = this.reach
		const fallen = this.position.y < y - below * diameter
		const drifted = Math.abs(this.position.x - x) > aside * diameter
		if (fallen || drifted) this.melting = true
		const change = (this.melting ? -seconds : seconds) / MELT_SECONDS
		this.amount = Math.min(1, Math.max(0, this.amount + change))
	}
}
