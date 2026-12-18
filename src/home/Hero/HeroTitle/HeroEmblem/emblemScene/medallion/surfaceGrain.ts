import {
	DataTexture,
	LinearFilter,
	LinearMipmapLinearFilter,
	RepeatWrapping,
} from 'three'

// Texture size, and how far each texel drops below white (0–255): reads as
// bead-blasting up close, never as a pattern.
const SIZE = 256
const DEPTH = 70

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
