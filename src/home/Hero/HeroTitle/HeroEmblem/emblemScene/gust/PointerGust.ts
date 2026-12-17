import type { Gust } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/gust/Gust'

// A move further on than this from the last starts from still air: the
// pointer had stopped between them.
const STILL_AFTER_MS = 100
// Two moves closer together than this are timed as this far apart, so a
// pair in one frame doesn't read as a rush of air.
const LEAST_SECONDS = 1 / 240

/**
 * The air the pointer stirs as it moves: fed each move, `from` gives
 * where the pointer is in the scene, y up, and how fast it went there
 * since the move before.
 */
export class PointerGust {
	private x = 0
	private y = 0
	private at = 0

	/** The gust the pointer's move in `event` stirs. */
	from({ clientX, clientY, timeStamp }: PointerEvent): Gust {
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
