import { Group } from 'three'
import { Avatar } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/avatar/Avatar'
import { COIN_GRID } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/coinGrid'
import { MedallionDisc } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/MedallionDisc'
import type { MedallionLayer } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/MedallionLayer'
import { ScatteredPixels } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/ScatteredPixels'

export type Placement = { x: number; y: number; diameter: number }

export type Scatter = { offsets: Float32Array; tumbles: Float32Array }

const SCATTERED = 0.03

const NO_SCATTER: Scatter = {
	offsets: new Float32Array(0),
	tumbles: new Float32Array(0),
}

const FNV1A = { offsetBasis: 0x811c9dc5, prime: 0x01000193 }

function pixelSeed(name: string, index: number) {
	let hash = FNV1A.offsetBasis
	for (const character of `${name}:${index}`) {
		hash = Math.imul(hash ^ character.charCodeAt(0), FNV1A.prime)
	}
	return hash >>> 0
}

export class Medallion extends Group {
	readonly radius = COIN_GRID.radius
	readonly center = COIN_GRID.center
	readonly tilt = new Group()
	readonly spin = new Group()
	readonly disc = new MedallionDisc()
	readonly avatar = new Avatar()
	count = 0
	seeds = new Uint32Array(0)
	isScattered = false
	private drawnAtRest = false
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
		this.drawnAtRest = false
	}

	place({ x, y, diameter }: Placement) {
		this.position.set(x, -y, 0)
		this.scale.setScalar(diameter / (2 * this.radius))
	}

	placeAtRest(slot: Placement) {
		this.place(slot)
		this.spin.rotation.set(0, 0, 0)
		this.disc.scale.setScalar(1)
		this.restPixels()
	}

	restPixels() {
		if (this.drawnAtRest) return this.drawLayers('drawMoving')
		this.scatterPixels(NO_SCATTER, () => 0, 0)
		this.drawnAtRest = true
	}

	scatterPixels(
		scatter: Scatter,
		scatteredBy: (pixel: number) => number,
		swirl: number,
	) {
		this.drawnAtRest = false
		const { offsets, tumbles } = scatter
		let farthest = 0
		for (let pixel = 0; pixel < this.count; pixel++) {
			const at = pixel * 3
			const amount = at < offsets.length ? scatteredBy(pixel) : 0
			farthest = Math.max(farthest, amount)
			this.pixelScatters.write(pixel, offsets, tumbles, at, amount, swirl)
		}
		this.drawLayers('draw')
		this.isScattered = farthest > SCATTERED
	}

	dispose() {
		this.disc.dispose()
		for (const layer of this.wornLayers) layer.dispose()
	}

	private drawLayers(drawing: 'draw' | 'drawMoving') {
		let from = 0
		for (const layer of this.wornLayers) {
			layer[drawing](this.pixelScatters, from)
			from += layer.rests.length / 3
		}
	}
}
