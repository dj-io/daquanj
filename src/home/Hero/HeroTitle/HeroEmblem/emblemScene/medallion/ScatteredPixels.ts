import type { Vector3 } from 'three'

/** Where a pose leaves one pixel, against where it would rest. */
export type PixelScatter = {
	/** How far out along its scatter it is: 0 home, 1 all the way. */
	out: number
	/** How far it's flung from its rest, in pixels of the art. */
	flung: Vector3
	/** How far it's tumbled about each axis, in radians. */
	tumbled: Vector3
	/** How far it's swirled round the medallion's centre, in radians. */
	swirled: number
}

// Per pixel: flung x, y and z, tumbled x, y and z, swirled, and how far
// out it is.
const STRIDE = 8

/**
 * Where the medallion's last pose left each of its pixels, the avatar's
 * and its headwear's: each layer knows where its own rest, so it reads
 * here how far each is out and draws it there.
 */
export class ScatteredPixels {
	private posed = new Float32Array(0)

	/** Room for `count` pixels, every one at rest. */
	hold(count: number) {
		this.posed = new Float32Array(count * STRIDE)
	}

	/**
	 * Records the `index`th pixel `amount` of the way out along its
	 * scatter: `offsets` and `tumbles` from `at`, swirled `swirl` at full.
	 */
	record(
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

	/** Into `out`: where the last pose left the `index`th pixel. */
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
