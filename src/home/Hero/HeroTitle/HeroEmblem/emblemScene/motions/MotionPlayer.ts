import type { Motion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/Motion'

type Playing = { motion: Motion; elapsedSeconds: number; finish: () => void }

export class MotionPlayer {
	private current: Playing | undefined

	get playing() {
		return this.current !== undefined
	}

	play(motion: Motion) {
		return new Promise<void>((finish) => {
			this.current = { motion, elapsedSeconds: 0, finish }
			motion(0)
		})
	}

	step(seconds: number) {
		const { current } = this
		if (!current) return false
		current.elapsedSeconds += seconds
		if (current.motion(current.elapsedSeconds)) return true
		this.current = undefined
		current.finish()
		return true
	}
}
