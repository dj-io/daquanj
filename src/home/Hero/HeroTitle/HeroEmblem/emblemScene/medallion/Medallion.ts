import { Group } from 'three'
import { Avatar } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/avatar/Avatar'
import { COIN_GRID } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/coinGrid'
import { MedallionDisc } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/MedallionDisc'
import type { MedallionLayer } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/MedallionLayer'
import { ScatteredPixels } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/ScatteredPixels'

/**
 * The medallion's centre and diameter on the page, in CSS pixels from
 * the document's top left.
 */
export type Placement = { x: number; y: number; diameter: number }

/**
 * Per pixel, x, y and z in a row: how far it lands from rest when fully
 * scattered, in pixels of the art, and how far it tumbles, in radians.
 */
export type Scatter = { offsets: Float32Array; tumbles: Float32Array }

// Scattered further than this, of the way out, a pixel is out of place.
const SCATTERED = 0.03

const NO_SCATTER: Scatter = {
	offsets: new Float32Array(0),
	tumbles: new Float32Array(0),
}

// A pixel's own seed, from its layer's name and its place there
// (FNV-1a): what else is struck never changes it.
function pixelSeed(name: string, index: number) {
	let hash = 0x811c9dc5
	for (const character of `${name}:${index}`) {
		hash = Math.imul(hash ^ character.charCodeAt(0), 0x01000193)
	}
	return hash >>> 0
}

/**
 * The coin: a gold-rimmed disc with the avatar struck on both faces, and
 * whatever it wears struck over it. Nested so each motion owns one
 * transform: the medallion itself is placed on the page, `tilt` turns
 * toward the pointer, `spin` plays the flips. A motion scatters every
 * layer's pixels at once with `pose`, so headwear forms and bursts with
 * the avatar.
 */
export class Medallion extends Group {
	/** In pixels of the art. */
	readonly radius = COIN_GRID.radius
	/** Where the medallion's centre falls on the art's grid, in pixels. */
	readonly center = COIN_GRID.center
	readonly tilt = new Group()
	readonly spin = new Group()
	readonly disc = new MedallionDisc()
	readonly avatar = new Avatar()
	/** How many pixels it has: the avatar's, then its headwear's. */
	count = 0
	/**
	 * Per pixel: its own seed, so it scatters its own way, whatever else
	 * is struck on the coin.
	 */
	seeds = new Uint32Array(0)
	/** Whether any of its pixels is still noticeably out of place. */
	scattered = false
	private readonly struck: MedallionLayer[] = []
	private readonly posed = new ScatteredPixels()

	constructor() {
		super()
		this.spin.add(this.disc)
		this.tilt.add(this.spin)
		this.add(this.tilt)
		this.wear(this.avatar)
	}

	/**
	 * x, y, z per pixel at rest, every layer's in the order they're worn,
	 * in pixels of the art from the centre, y up: a copy, for a motion to
	 * scatter from.
	 */
	get rests() {
		const rests = new Float32Array(this.count * 3)
		let at = 0
		for (const layer of this.struck) {
			rests.set(layer.rests, at)
			at += layer.rests.length
		}
		return rests
	}

	/** Its radius on the page, in CSS pixels, at its current size. */
	get radiusOnPage() {
		return this.radius * this.scale.x
	}

	/** Strikes `layer` over what's there: it scatters with the rest. */
	wear(layer: MedallionLayer) {
		this.struck.push(layer)
		this.spin.add(layer.group)
		this.seeds = Uint32Array.from(
			this.struck.flatMap(({ name, rests }) =>
				Array.from({ length: rests.length / 3 }, (_, index) =>
					pixelSeed(name, index),
				),
			),
		)
		this.count = this.seeds.length
		this.posed.hold(this.count)
	}

	place({ x, y, diameter }: Placement) {
		this.position.set(x, -y, 0)
		this.scale.setScalar(diameter / (2 * this.radius))
	}

	/** In `slot`, upright, every pixel home. */
	restAt(slot: Placement) {
		this.place(slot)
		this.spin.rotation.set(0, 0, 0)
		this.disc.scale.setScalar(1)
		this.pose()
	}

	/**
	 * Poses each pixel `scatteredBy` of the way from rest (0) to fully
	 * scattered (1), swirled `swirl` radians round the centre at full
	 * scatter, and has every layer draw its own there. With no
	 * `scatter`, every pixel rests; so does any worn since the scatter
	 * was made, which has none.
	 */
	pose(
		scatter: Scatter = NO_SCATTER,
		scatteredBy: (pixel: number) => number = () => 0,
		swirl = 0,
	) {
		const { offsets, tumbles } = scatter
		let farthest = 0
		for (let pixel = 0; pixel < this.count; pixel++) {
			const at = pixel * 3
			const amount = at < offsets.length ? scatteredBy(pixel) : 0
			farthest = Math.max(farthest, amount)
			this.posed.record(pixel, offsets, tumbles, at, amount, swirl)
		}
		let from = 0
		for (const layer of this.struck) {
			layer.draw(this.posed, from)
			from += layer.rests.length / 3
		}
		this.scattered = farthest > SCATTERED
	}

	dispose() {
		this.disc.dispose()
		for (const layer of this.struck) layer.dispose()
	}
}
