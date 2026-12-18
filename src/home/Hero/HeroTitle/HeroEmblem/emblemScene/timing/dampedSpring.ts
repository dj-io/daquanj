type Spring = {
	angularFrequency: number
	dampingRatio: number
}

export function dampedSpring(
	seconds: number,
	{ angularFrequency, dampingRatio }: Spring,
) {
	const decay = dampingRatio * angularFrequency
	const ringing = angularFrequency * Math.sqrt(1 - dampingRatio ** 2)
	const swing =
		Math.cos(ringing * seconds) +
		(decay / ringing) * Math.sin(ringing * seconds)
	return 1 - Math.exp(-decay * seconds) * swing
}
