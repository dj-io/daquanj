/** 0 before `start`, 1 from `start + duration` on, linear between. */
export function progressThrough(
	seconds: number,
	start: number,
	duration: number,
) {
	return Math.min(1, Math.max(0, (seconds - start) / duration))
}
