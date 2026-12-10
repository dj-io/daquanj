/** A random number from `min` up to `max`. */
export function randomBetween(min: number, max: number) {
	return min + Math.random() * (max - min)
}
