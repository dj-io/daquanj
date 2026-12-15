type Spring = {
	/** How fast it swings, in radians a second. */
	frequency: number
	/** The damping ratio: under 1 it overshoots, nearer 0 it rings longer. */
	damping: number
}

/**
 * Where a weight on a spring, let go at 0 and pulled toward 1, is after
 * `seconds`: the closed-form solution, so it lands the same every time.
 */
export function dampedSpring(seconds: number, { frequency, damping }: Spring) {
	const decay = damping * frequency
	const ringing = frequency * Math.sqrt(1 - damping ** 2)
	const swing =
		Math.cos(ringing * seconds) +
		(decay / ringing) * Math.sin(ringing * seconds)
	return 1 - Math.exp(-decay * seconds) * swing
}
