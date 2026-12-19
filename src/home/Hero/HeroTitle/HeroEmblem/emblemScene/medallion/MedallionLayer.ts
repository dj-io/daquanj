import type { Object3D } from 'three'
import type { ScatteredPixels } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/ScatteredPixels'

export type MedallionLayer = {
	readonly name: string
	readonly rests: Float32Array
	readonly group: Object3D
	draw: (posed: ScatteredPixels, from: number) => void
	drawMoving: (posed: ScatteredPixels, from: number) => void
	dispose: () => void
}
