export type SeededRandom = ReturnType<typeof seededRandom>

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
