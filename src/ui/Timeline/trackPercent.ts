/**
 * Where a date falls along a track covering `range`, as a percentage from
 * its left edge, clamped to the track.
 */
export function trackPercent(date: Date, range: { start: Date; end: Date }) {
	const origin = range.start.getTime()
	const total = range.end.getTime() - origin
	return Math.min(100, Math.max(0, ((date.getTime() - origin) / total) * 100))
}
