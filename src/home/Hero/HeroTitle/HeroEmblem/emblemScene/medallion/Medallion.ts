import { Group } from 'three'
import { Avatar } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/avatar/Avatar'
import { COIN_GRID } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/coinGrid'
import { MedallionDisc } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/MedallionDisc'
import type { MedallionLayer } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/MedallionLayer'
import { ScatteredPixels } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/ScatteredPixels'

// CSS pixels from the document's top-left.
export type Placement = { x: number; y: number; diameter: number }

// Per pixel x, y, z: the offset at full scatter in art pixels, and the tumble
// in radians.
export type Scatter = { offsets: Float32Array; tumbles: Float32Array }

// A pixel scattered more than this fraction of the way counts as out of place.
const SCATTERED = 0.03

const NO_SCATTER: Scatter = {
	offsets: new Float32Array(0),
	tumbles: new Float32Array(0),
}

// FNV-1a hash of the layer name and index, so a pixel's seed doesn't change
// when other layers are added.
function pixelSeed(name: string, index: number) {
	let hash = 0x811c9dc5
	for (const character of `${name}:${index}`) {
		hash = Math.imul(hash ^ character.charCodeAt(0), 0x01000193)
	}
	return hash >>> 0
}

// Nested groups so each motion owns one transform: the medallion is placed on
// the page, `tilt` follows the pointer, and `spin` plays flips. Every layer's
// pixels scatter together, so headwear bursts and re-forms with the avatar.
export class Medallion extends Group {
	// In art pixels.
	readonly radius = COIN_GRID.radius
	readonly center = COIN_GRID.center
	readonly tilt = new Group()
	readonly spin = new Group()
	readonly disc = new MedallionDisc()
	readonly avatar = new Avatar()
	count = 0
	seeds = new Uint32Array(0)
	isScattered = false
	private readonly wornLayers: MedallionLayer[] = []
	private readonly pixelScatters = new ScatteredPixels()

	constructor() {
		super()
		this.spin.add(this.disc)
		this.tilt.add(this.spin)
		this.add(this.tilt)
		this.addLayer(this.avatar)
	}

	get rests() {
		const rests = new Float32Array(this.count * 3)
		let at = 0
		for (const layer of this.wornLayers) {
			rests.set(layer.rests, at)
			at += layer.rests.length
		}
		return rests
	}

	get radiusOnPage() {
		return this.radius * this.scale.x
	}

	addLayer(layer: MedallionLayer) {
		this.wornLayers.push(layer)
		this.spin.add(layer.group)
		this.seeds = Uint32Array.from(
			this.wornLayers.flatMap(({ name, rests }) =>
				Array.from({ length: rests.length / 3 }, (_, index) =>
					pixelSeed(name, index),
				),
			),
		)
		this.count = this.seeds.length
		this.pixelScatters.resize(this.count)
	}

	place({ x, y, diameter }: Placement) {
		this.position.set(x, -y, 0)
		this.scale.setScalar(diameter / (2 * this.radius))
	}

	placeAtRest(slot: Placement) {
		this.place(slot)
		this.spin.rotation.set(0, 0, 0)
		this.disc.scale.setScalar(1)
		this.scatterPixels()
	}

	// `scatteredBy(pixel)` is 0 at rest and 1 fully scattered; `swirl` is the
	// rotation in radians at full scatter. Layers added after the scatter was
	// made have no offsets, so they stay at rest.
	scatterPixels(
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
			this.pixelScatters.write(pixel, offsets, tumbles, at, amount, swirl)
		}
		let from = 0
		for (const layer of this.wornLayers) {
			layer.draw(this.pixelScatters, from)
			from += layer.rests.length / 3
		}
		this.isScattered = farthest > SCATTERED
	}

	dispose() {
		this.disc.dispose()
		for (const layer of this.wornLayers) layer.dispose()
	}
}
