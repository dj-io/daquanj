type Spring = {
	// Radians per second.
	frequency: number
	// Damping ratio: below 1 overshoots; nearer 0 rings longer.
	damping: number
}

// Closed-form solution for a spring released at 0 toward 1, so it lands the
// same every time.
export function dampedSpring(seconds: number, { frequency, damping }: Spring) {
	const decay = damping * frequency
	const ringing = frequency * Math.sqrt(1 - damping ** 2)
	const swing =
		Math.cos(ringing * seconds) +
		(decay / ringing) * Math.sin(ringing * seconds)
	return 1 - Math.exp(-decay * seconds) * swing
}
