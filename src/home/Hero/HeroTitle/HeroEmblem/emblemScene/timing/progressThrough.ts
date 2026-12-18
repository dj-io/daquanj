export function progressThrough(
	seconds: number,
	start: number,
	duration: number,
) {
	return Math.min(1, Math.max(0, (seconds - start) / duration))
}
