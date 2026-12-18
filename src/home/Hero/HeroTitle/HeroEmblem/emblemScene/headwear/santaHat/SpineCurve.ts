import type { Vector2 } from 'three'

export type CurvePoint = {
	x: number
	y: number
	angle: number
	// Radians turned per pixel of length, anticlockwise positive.
	bend: number
}

// Sample spacing in pixels: fine enough to place pixels to a tenth of a pixel.
const SPACING = 0.1
// Values per sample: x, y, angle, bend.
const STRIDE = 4

const heading = { angle: 0, bend: 0 }

// Scans from the first link on every read: with about 8 links, carrying a
// cursor between reads measured slower.
function headingAt(angles: number[], middles: number[], along: number) {
	heading.bend = 0
	if (along <= middles[0]) {
		heading.angle = angles[0]
		return heading
	}
	for (let link = 0; link < middles.length - 1; link++) {
		if (along > middles[link + 1]) continue
		const between = middles[link + 1] - middles[link]
		const turn = angles[link + 1] - angles[link]
		heading.angle = angles[link] + (turn * (along - middles[link])) / between
		heading.bend = turn / between
		return heading
	}
	heading.angle = angles[angles.length - 1]
	return heading
}

function interpolateSample(
	samples: Float32Array,
	from: number,
	offset: number,
	share: number,
) {
	const here = samples[from + offset]
	return here + (samples[from + STRIDE + offset] - here) * share
}

// A smooth curve through the chain's points, as a bent rod would lie: its
// direction changes linearly between link midpoints, so curvature is
// continuous, and its length equals the chain's.
export class SpineCurve {
	length = 0
	private samples = new Float32Array(0)
	private readonly angles: number[] = []
	private readonly middles: number[] = []

	fit(points: Vector2[]) {
		const { angles, middles } = this
		angles.length = middles.length = 0
		let start = 0
		for (let link = 0; link < points.length - 1; link++) {
			const dx = points[link + 1].x - points[link].x
			const dy = points[link + 1].y - points[link].y
			const span = Math.hypot(dx, dy)
			const angle = Math.atan2(dy, dx)
			const previous = link ? angles[link - 1] : angle
			const turn = angle - previous
			angles.push(previous + Math.atan2(Math.sin(turn), Math.cos(turn)))
			middles.push(start + span / 2)
			start += span
		}
		this.length = start
		const count = Math.ceil(start / SPACING) + 1
		if (this.samples.length !== count * STRIDE) {
			this.samples = new Float32Array(count * STRIDE)
		}
		const spacing = start / (count - 1)
		let { x, y } = points[0]
		for (let sample = 0; sample < count; sample++) {
			const at = sample * STRIDE
			const { angle, bend } = headingAt(angles, middles, sample * spacing)
			this.samples[at] = x
			this.samples[at + 1] = y
			this.samples[at + 2] = angle
			this.samples[at + 3] = bend
			const ahead = headingAt(angles, middles, (sample + 0.5) * spacing).angle
			x += Math.cos(ahead) * spacing
			y += Math.sin(ahead) * spacing
		}
	}

	pointAt(along: number, out: CurvePoint) {
		const { samples } = this
		const last = samples.length / STRIDE - 1
		const held = Math.min(Math.max(along, 0), this.length)
		const place = (held / this.length) * last
		const index = Math.min(Math.floor(place), last - 1)
		const share = place - index
		const from = index * STRIDE
		out.x = interpolateSample(samples, from, 0, share)
		out.y = interpolateSample(samples, from, 1, share)
		out.angle = interpolateSample(samples, from, 2, share)
		out.bend = interpolateSample(samples, from, 3, share)
		return out
	}

	nearestArcLength(x: number, y: number) {
		const count = this.samples.length / STRIDE
		let closest = Infinity
		let along = 0
		for (let sample = 0; sample < count; sample++) {
			const at = sample * STRIDE
			const away = Math.hypot(this.samples[at] - x, this.samples[at + 1] - y)
			if (away >= closest) continue
			closest = away
			along = (sample / (count - 1)) * this.length
		}
		return along
	}
}
