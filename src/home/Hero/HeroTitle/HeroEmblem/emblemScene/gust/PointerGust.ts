import type { Gust } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/gust/Gust'

// A move more than this long after the last starts from still air: the pointer
// had stopped.
const STILL_AFTER_MS = 100
// Moves closer together than this are timed as this far apart, so two events in
// one frame don't read as a rush of air.
const LEAST_SECONDS = 1 / 240

export class PointerGust {
	private x = 0
	private y = 0
	private at = 0

	gustFrom({ clientX, clientY, timeStamp }: PointerEvent): Gust {
		const x = clientX + window.scrollX
		const y = -(clientY + window.scrollY)
		const since = timeStamp - this.at
		const seconds = Math.max(since / 1000, LEAST_SECONDS)
		const moving = since < STILL_AFTER_MS
		const gust = {
			x,
			y,
			vx: moving ? (x - this.x) / seconds : 0,
			vy: moving ? (y - this.y) / seconds : 0,
		}
		this.x = x
		this.y = y
		this.at = timeStamp
		return gust
	}
}
