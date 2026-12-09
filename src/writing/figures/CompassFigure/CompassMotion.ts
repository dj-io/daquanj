import { COMPASS_GEOMETRY } from '@/writing/figures/CompassFigure/compassGeometry'

/** Where the compass is: its legs' opening (radians) and drop (SVG units). */
export type CompassPose = { opening: number; y: number }

// The fall and the spring that opens the legs, in SVG units and seconds.
const MOTION = {
	startY: -14,
	gravity: 520,
	bounce: 0.32,
	/** Below this speed a bounce counts as landed. */
	settleSpeed: 22,
	maxDropSeconds: 0.55,
	openStiffness: 78,
	openDamping: 6.8,
	openSeconds: 0.9,
}

/**
 * The compass's entrance: it drops and bounces to rest, then its legs
 * spring open. Advance it with `step`; read where it is with `pose`.
 */
export class CompassMotion {
	private phase: 'drop' | 'open' | 'done' = 'drop'
	private phaseTime = 0
	private opening = COMPASS_GEOMETRY.closedOpening
	private openingVelocity = 0
	private y = MOTION.startY
	private yVelocity = 0

	/** Where the compass is now. */
	get pose(): CompassPose {
		return { opening: this.opening, y: this.y }
	}

	/** Whether it has come to rest open. */
	get done() {
		return this.phase === 'done'
	}

	/** Moves it on by `seconds`. */
	step(seconds: number) {
		this.phaseTime += seconds
		if (this.phase === 'drop') this.fall(seconds)
		// Not `else`: the spring starts on the frame the compass lands.
		if (this.phase === 'open') this.open(seconds)
	}

	private fall(seconds: number) {
		this.yVelocity += MOTION.gravity * seconds
		this.y += this.yVelocity * seconds
		if (this.y < 0) return

		this.y = 0
		this.yVelocity *= -MOTION.bounce
		const landed =
			Math.abs(this.yVelocity) < MOTION.settleSpeed ||
			this.phaseTime > MOTION.maxDropSeconds
		if (landed) this.enter('open')
	}

	private open(seconds: number) {
		if (this.phaseTime > MOTION.openSeconds) {
			this.opening = COMPASS_GEOMETRY.restOpening
			this.openingVelocity = 0
			this.enter('done')
			return
		}
		const pull =
			MOTION.openStiffness * (COMPASS_GEOMETRY.restOpening - this.opening) -
			MOTION.openDamping * this.openingVelocity
		this.openingVelocity += pull * seconds
		this.opening += this.openingVelocity * seconds
	}

	private enter(phase: 'open' | 'done') {
		this.phase = phase
		this.phaseTime = 0
		this.yVelocity = 0
		this.y = 0
	}
}
