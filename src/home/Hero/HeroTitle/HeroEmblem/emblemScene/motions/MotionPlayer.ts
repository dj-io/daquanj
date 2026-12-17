import type { Motion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/Motion'

type Playing = { motion: Motion; startedAt: number; finish: () => void }

/**
 * Plays one motion at a time: `play` poses its first frame at once,
 * `step` poses it each frame after, and its promise resolves as it ends.
 */
export class MotionPlayer {
	private current: Playing | undefined

	get playing() {
		return this.current !== undefined
	}

	/** Starts `motion` now; resolves once it has run its course. */
	play(motion: Motion) {
		return new Promise<void>((finish) => {
			this.current = { motion, startedAt: performance.now(), finish }
			motion(0)
		})
	}

	/**
	 * Poses the motion playing at `now`, ending it once it's done. Returns
	 * whether one played.
	 */
	step(now: number) {
		const { current } = this
		if (!current) return false
		if (current.motion((now - current.startedAt) / 1000)) return true
		this.current = undefined
		current.finish()
		return true
	}
}
