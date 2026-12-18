import type { Motion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/Motion'

type Playing = { motion: Motion; startedAt: number; finish: () => void }

export class MotionPlayer {
	private current: Playing | undefined

	get playing() {
		return this.current !== undefined
	}

	play(motion: Motion) {
		return new Promise<void>((finish) => {
			this.current = { motion, startedAt: performance.now(), finish }
			motion(0)
		})
	}

	step(now: number) {
		const { current } = this
		if (!current) return false
		if (current.motion((now - current.startedAt) / 1000)) return true
		this.current = undefined
		current.finish()
		return true
	}
}
