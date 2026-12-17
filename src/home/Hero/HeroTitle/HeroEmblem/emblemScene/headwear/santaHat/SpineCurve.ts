import type { Vector2 } from 'three'

/** A place on the curve: where, which way it runs, how sharply it bends. */
export type CurvePoint = {
	x: number
	y: number
	angle: number
	/** Radians it turns per pixel along it, anticlockwise positive. */
	bend: number
}

// Pixels between samples along it: fine enough that a pixel's place on
// it is read to a tenth of a pixel.
const SPACING = 0.1
// Per sample: x, y, angle, bend.
const STRIDE = 4

const heading = { angle: 0, bend: 0 }

// Into `heading`: the direction `along` the curve, turning evenly from
// one link's middle to the next's, and how fast it turns there.
function steer(angles: number[], middles: number[], along: number) {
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

/**
 * A smooth curve through a chain of points, as a rod would lie through
 * them: its direction turns steadily from one link's middle to the
 * next's, so its bend is continuous, and it's as long as the chain.
 * Read anywhere along it, by length from its start, with `at`.
 */
export class SpineCurve {
	length = 0
	private samples = new Float32Array(0)
	private readonly angles: number[] = []
	private readonly middles: number[] = []

	/** Lays the curve through `points`, first to last. */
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
			const { angle, bend } = steer(angles, middles, sample * spacing)
			this.samples[at] = x
			this.samples[at + 1] = y
			this.samples[at + 2] = angle
			this.samples[at + 3] = bend
			const ahead = steer(angles, middles, (sample + 0.5) * spacing).angle
			x += Math.cos(ahead) * spacing
			y += Math.sin(ahead) * spacing
		}
	}

	/** Where it is `along` pixels from its start, held to its ends. */
	at(along: number, out: CurvePoint) {
		const last = this.samples.length / STRIDE - 1
		const held = Math.min(Math.max(along, 0), this.length)
		const place = (held / this.length) * last
		const from = Math.min(Math.floor(place), last - 1)
		const share = place - from
		const a = from * STRIDE
		const mix = (offset: number) =>
			this.samples[a + offset] +
			(this.samples[a + STRIDE + offset] - this.samples[a + offset]) * share
		out.x = mix(0)
		out.y = mix(1)
		out.angle = mix(2)
		out.bend = mix(3)
		return out
	}

	/** How far along it lies the place nearest (`x`, `y`). */
	nearest(x: number, y: number) {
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
