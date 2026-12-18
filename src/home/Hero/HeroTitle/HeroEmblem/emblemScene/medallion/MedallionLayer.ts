import type { Object3D } from 'three'
import type { ScatteredPixels } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/ScatteredPixels'

export type MedallionLayer = {
	// Seeds each pixel's scatter.
	readonly name: string
	// x, y, z per pixel at rest, in art pixels from the coin's centre, y up.
	readonly rests: Float32Array
	readonly group: Object3D
	// Draws its pixels from the `from`th entry of `posed` on.
	draw: (posed: ScatteredPixels, from: number) => void
	dispose: () => void
}
