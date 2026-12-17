import type { Object3D } from 'three'
import type { ScatteredPixels } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/ScatteredPixels'

/**
 * Pixels struck on the medallion: the avatar, and whatever it wears.
 * When a motion scatters the medallion, every layer's pixels scatter
 * with the rest and come home with them, so headwear forms and bursts
 * with the avatar, whatever it is.
 */
export type MedallionLayer = {
	/** Names it, so each of its pixels scatters its own way. */
	readonly name: string
	/**
	 * x, y, z per pixel at rest, in pixels of the art from the coin's
	 * centre, y up.
	 */
	readonly rests: Float32Array
	/** What draws it, set on the medallion's spin. */
	readonly group: Object3D
	/**
	 * Draws its pixels where the medallion's last pose left them: its
	 * own, from the `from`th in `posed` on.
	 */
	draw: (posed: ScatteredPixels, from: number) => void
	dispose: () => void
}
