import {
	DataTexture,
	LinearFilter,
	LinearMipmapLinearFilter,
	RepeatWrapping,
} from 'three'

const SIZE = 256
const DEPTH = 70

let sharedGrain: DataTexture | undefined

export function surfaceGrain(repeat: number) {
	sharedGrain ??= grainTexture()
	const grain = sharedGrain.clone()
	grain.repeat.set(repeat, repeat)
	return grain
}

function grainTexture() {
	const grain = new DataTexture(grainTexels(), SIZE, SIZE)
	grain.wrapS = grain.wrapT = RepeatWrapping
	grain.magFilter = LinearFilter
	grain.minFilter = LinearMipmapLinearFilter
	grain.generateMipmaps = true
	grain.needsUpdate = true
	return grain
}

function grainTexels() {
	const texels = new Uint8Array(SIZE * SIZE * 4)
	for (let at = 0; at < texels.length; at += 4) {
		const value = 255 - Math.floor(Math.random() * DEPTH)
		texels[at] = texels[at + 1] = texels[at + 2] = value
		texels[at + 3] = 255
	}
	return texels
}
