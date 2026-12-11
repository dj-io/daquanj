import {
	DataTexture,
	LinearFilter,
	LinearMipmapLinearFilter,
	RepeatWrapping,
} from 'three'

// Texels across the texture, and how far each strays below full (0–255):
// enough to read as bead-blasting up close, never as a pattern.
const SIZE = 256
const DEPTH = 70

/**
 * A tiling field of fine random grain: as a bump map it pits a surface
 * like bead-blasting; as a roughness map it breaks up its sheen. Made
 * here rather than downloaded.
 */
export function surfaceGrain(repeat: number) {
	const texels = new Uint8Array(SIZE * SIZE * 4)
	for (let index = 0; index < SIZE * SIZE; index++) {
		const value = 255 - Math.floor(Math.random() * DEPTH)
		texels.fill(value, index * 4, index * 4 + 3)
		texels[index * 4 + 3] = 255
	}
	const grain = new DataTexture(texels, SIZE, SIZE)
	grain.wrapS = grain.wrapT = RepeatWrapping
	grain.repeat.set(repeat, repeat)
	grain.magFilter = LinearFilter
	grain.minFilter = LinearMipmapLinearFilter
	grain.generateMipmaps = true
	grain.needsUpdate = true
	return grain
}
