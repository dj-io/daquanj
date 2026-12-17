/** A stream from `seededRandom`: each call, the next number in it. */
export type SeededRandom = ReturnType<typeof seededRandom>

/**
 * A repeatable stream of random numbers from `seed` (mulberry32): each
 * call returns the next, from `min` up to `max`. The same seed draws the
 * same scene every time, so a picture of it can stand in for it.
 */
export function seededRandom(seed: number) {
	let state = seed >>> 0
	return (min: number, max: number) => {
		state = (state + 0x6d2b79f5) >>> 0
		let mixed = Math.imul(state ^ (state >>> 15), state | 1)
		mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61)
		const unit = ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296
		return min + unit * (max - min)
	}
}
