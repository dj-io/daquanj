import { Quaternion, Vector3 } from 'three'
import { randomBetween } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/randomBetween'

/** The coin the snow falls round: its centre in the scene, y up, and size. */
export type FlurryCoin = { x: number; y: number; diameter: number }

/** How far a flake goes before it melts, in the coin's diameters. */
type Reach = { below: number; aside: number }

// Where a flake starts, in the coin's diameters from its centre: over
// its top, staggered so no line shows where they appear, and across it,
// most over the coin, fewer out to its sides. Most start near the
// coin's own depth, in the punk's pixels, where they can land on it;
// the rest far in front or behind, for depth.
const START = {
	above: { least: 0.75, most: 1.35 },
	across: 0.95,
	nearShare: 0.8,
	near: { least: -1.4, most: 1.6 },
	far: { least: -25, most: 35 },
}
// How far below the coin's centre a flake falls before it melts: most
// just past its bottom edge, a few on into the hero below it, a long
// tail drawn by raising a share to `skew`. And how far out to either
// side it can drift, blown or left behind as the coin moves.
const REACH = {
	below: { least: 0.55, tail: 1.75, skew: 2.5 },
	aside: { least: 1.15, most: 1.6 },
}
// Snow thrown off the coin flies further before it melts.
const THROWN: Reach = { below: 2, aside: 2 }
// How fast a flake tumbles as it falls, in radians a second, each about
// an axis of its own, so no two catch the light the same way.
const TUMBLE = { least: 0.6, most: 2.2 }
// Seconds a flake takes to grow in where it starts, or to melt away.
const MELT_SECONDS = 0.4

const turning = new Quaternion()

// Fewer the further from 0: two random shares, added, peak in the middle.
function mostlyMiddle(spread: number) {
	return (Math.random() + Math.random() - 1) * spread
}

/**
 * One flake in the flurry round the coin: it grows in where it starts,
 * falls, and melts once it's fallen or drifted as far as its own reach,
 * so where the snow ends is ragged, as real snow's is, and never a line.
 */
export class Flake {
	readonly position: Vector3
	readonly velocity: Vector3
	/** Thrown off the coin in a clump, rather than falling as a flake. */
	readonly clump: boolean
	/** Where in its sway it starts, in radians. */
	readonly sway: number
	/** How it's turned now, tumbling as it falls. */
	readonly turned = new Quaternion().random()
	private readonly reach: Reach
	private readonly tumbleAxis = new Vector3().randomDirection()
	private readonly tumbleRate = randomBetween(TUMBLE.least, TUMBLE.most)
	/** How much of it there is: 0 nothing yet or melted away, 1 all. */
	private left: number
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
		this.left = clump ? 1 : 0
	}

	/** A flake starting over `coin`, at `scale` CSS pixels a punk pixel. */
	static over({ x, y, diameter }: FlurryCoin, scale: number) {
		const depth = Math.random() < START.nearShare ? START.near : START.far
		const { above, across } = START
		const { below, aside } = REACH
		return new Flake(
			new Vector3(
				x + mostlyMiddle(across) * diameter,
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

	/** A clump of settled snow thrown from `at` at `velocity`. */
	static thrown(at: Vector3, velocity: Vector3) {
		return new Flake(at, velocity, true, THROWN)
	}

	/** How much of its full size it has: it eases in, and out. */
	get share() {
		return this.left * this.left * (3 - 2 * this.left)
	}

	/** Melted away, and done with. */
	get gone() {
		return this.melting && this.left === 0
	}

	/**
	 * Tumbles it, and grows it or melts it, `seconds` on: once it's past
	 * its reach round `coin`, it melts, and doesn't come back.
	 */
	age(seconds: number, { x, y, diameter }: FlurryCoin) {
		turning.setFromAxisAngle(this.tumbleAxis, this.tumbleRate * seconds)
		this.turned.premultiply(turning)
		const { below, aside } = this.reach
		const fallen = this.position.y < y - below * diameter
		const drifted = Math.abs(this.position.x - x) > aside * diameter
		if (fallen || drifted) this.melting = true
		const change = (this.melting ? -seconds : seconds) / MELT_SECONDS
		this.left = Math.min(1, Math.max(0, this.left + change))
	}
}
