import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import { randomBetween } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/randomBetween'

type Point = { x: number; y: number }

// The head turns at most this far, most of the way once the pointer is
// `reachPx` off. The eyes reach their corners sooner and faster: they
// lead and the head follows, as anyone's do.
const HEAD = {
	yawRadians: 0.42,
	pitchRadians: 0.3,
	rollPerYaw: 0.06,
	reachPx: 520,
	rate: 4,
}
const PUPILS = { reachPx: 220, rate: 16, risePixels: 0.18 }
const IDLE_SECONDS = 4
const GLANCE = { leastSeconds: 1.4, mostSeconds: 3.2, reachPx: 360 }
// Attending to something, the head turns most of the way sooner: a look,
// not a drift.
const ATTENTION_REACH_PX = 240

// How much of the gap to a target to close this frame, closing at `rate`
// per second whatever the frame rate: exponential smoothing.
function shareToClose(rate: number, seconds: number) {
	return 1 - Math.exp(-rate * seconds)
}

/**
 * The punk's attention: head and pupils follow the pointer anywhere on
 * the page, and glance about on their own once it's been idle a while.
 * Tell it where the pointer is with `lookAt`, or give it something to
 * hold its look on with `attend`; advance it with `step`.
 */
export class Gaze {
	private readonly medallion: Medallion
	private pointer: Point | undefined
	private attention: (() => Point) | undefined
	private idleSeconds = IDLE_SECONDS
	private nextGlanceIn = 0
	private glance: Point = { x: 0, y: 0 }
	private readonly head = { yaw: 0, pitch: 0 }
	private readonly pupilShift = { x: 0, y: 0 }

	constructor(medallion: Medallion) {
		this.medallion = medallion
	}

	get attending() {
		return this.attention !== undefined
	}

	lookAt(pointer: Point) {
		this.pointer = pointer
		this.idleSeconds = 0
	}

	/** Looks where `target` says until given none, pointer or not. */
	attend(target?: () => Point) {
		this.attention = target
		this.idleSeconds = 0
	}

	/**
	 * Turns the head and slides the pupils a step toward the target, the
	 * medallion's centre being at `center`, as far as `aliveness` allows:
	 * 0 is the still art, 1 fully awake.
	 */
	step(seconds: number, center: Point, aliveness: number) {
		this.idleSeconds += seconds
		this.nextGlanceIn -= seconds
		const idle = this.idleSeconds >= IDLE_SECONDS || !this.pointer
		if (idle && this.nextGlanceIn <= 0) this.glanceElsewhere()
		const looking = this.attention?.() ?? (idle ? undefined : this.pointer)
		const away = looking
			? { x: looking.x - center.x, y: looking.y - center.y }
			: this.glance
		const reach = this.attention ? ATTENTION_REACH_PX : HEAD.reachPx
		this.turnToward(away, reach, seconds)

		const { head, pupilShift } = this
		this.medallion.tilt.rotation.set(
			head.pitch * aliveness,
			head.yaw * aliveness,
			-head.yaw * HEAD.rollPerYaw * aliveness,
		)
		this.medallion.avatar.shiftPupils(
			((1 + pupilShift.x) / 2) * aliveness,
			pupilShift.y * PUPILS.risePixels * aliveness,
		)
	}

	private glanceElsewhere() {
		const { leastSeconds, mostSeconds } = GLANCE
		this.nextGlanceIn = randomBetween(leastSeconds, mostSeconds)
		this.glance = {
			x: randomBetween(-1, 1) * GLANCE.reachPx,
			y: randomBetween(-0.6, 0.6) * GLANCE.reachPx,
		}
	}

	// The head turns most of the way once `away` is `reachPx` off.
	private turnToward(away: Point, reachPx: number, seconds: number) {
		const { head, pupilShift } = this
		const target = {
			yaw: HEAD.yawRadians * Math.tanh(away.x / reachPx),
			pitch: HEAD.pitchRadians * Math.tanh(away.y / reachPx),
			pupilX: Math.tanh(away.x / PUPILS.reachPx),
			pupilY: Math.tanh(away.y / PUPILS.reachPx),
		}
		const headShare = shareToClose(HEAD.rate, seconds)
		const pupilShare = shareToClose(PUPILS.rate, seconds)
		head.yaw += (target.yaw - head.yaw) * headShare
		head.pitch += (target.pitch - head.pitch) * headShare
		pupilShift.x += (target.pupilX - pupilShift.x) * pupilShare
		pupilShift.y += (target.pupilY - pupilShift.y) * pupilShare
	}
}
