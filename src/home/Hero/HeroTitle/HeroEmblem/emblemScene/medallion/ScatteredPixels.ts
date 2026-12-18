import type { Vector3 } from 'three'

// `out` runs from 0 (at rest) to 1 (fully scattered). Offsets are in art
// pixels, angles in radians.
export type PixelScatter = {
	out: number
	flung: Vector3
	tumbled: Vector3
	swirled: number
}

// Values per pixel: flung x, y, z, tumbled x, y, z, swirl, and out.
const STRIDE = 8

export class ScatteredPixels {
	private posed = new Float32Array(0)

	resize(count: number) {
		this.posed = new Float32Array(count * STRIDE)
	}

	write(
		index: number,
		offsets: Float32Array,
		tumbles: Float32Array,
		at: number,
		amount: number,
		swirl: number,
	) {
		const from = index * STRIDE
		for (let axis = 0; axis < 3; axis++) {
			this.posed[from + axis] = (offsets[at + axis] ?? 0) * amount
			this.posed[from + 3 + axis] = (tumbles[at + axis] ?? 0) * amount
		}
		this.posed[from + 6] = swirl * amount
		this.posed[from + 7] = amount
	}

	read(index: number, out: PixelScatter) {
		const from = index * STRIDE
		const { posed } = this
		out.flung.set(posed[from], posed[from + 1], posed[from + 2])
		out.tumbled.set(posed[from + 3], posed[from + 4], posed[from + 5])
		out.swirled = posed[from + 6]
		out.out = posed[from + 7]
		return out
	}
}
