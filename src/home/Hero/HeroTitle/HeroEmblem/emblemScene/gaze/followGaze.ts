import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/buildMedallion'
import { randomBetween } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/randomBetween'

type Point = { x: number; y: number }

export type Gaze = {
	lookAt: (pointer: Point) => void
	/**
	 * Turns the head and slides the pupils a step toward the target, as
	 * far as `aliveness` allows: 0 is the still art, 1 fully awake.
	 */
	update: (
		seconds: number,
		medallion: Medallion,
		center: Point,
		aliveness: number,
	) => void
}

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

/**
 * The punk's attention: head and pupils follow the pointer anywhere on
 * the page, and glance about on their own once it's been idle a while.
 */
export function followGaze(): Gaze {
	let pointer: Point | undefined
	let idleSeconds = IDLE_SECONDS
	let nextGlanceIn = 0
	let glance: Point = { x: 0, y: 0 }
	const head = { yaw: 0, pitch: 0 }
	const pupilShift = { x: 0, y: 0 }

	return {
		lookAt: (point) => {
			pointer = point
			idleSeconds = 0
		},
		update: (seconds, { tilt, rests, eyes }, center, aliveness) => {
			idleSeconds += seconds
			nextGlanceIn -= seconds
			const idle = idleSeconds >= IDLE_SECONDS || !pointer
			if (idle && nextGlanceIn <= 0) {
				const { leastSeconds, mostSeconds } = GLANCE
				nextGlanceIn = randomBetween(leastSeconds, mostSeconds)
				glance = {
					x: randomBetween(-1, 1) * GLANCE.reachPx,
					y: randomBetween(-0.6, 0.6) * GLANCE.reachPx,
				}
			}
			const away =
				pointer && !idle
					? { x: pointer.x - center.x, y: pointer.y - center.y }
					: glance

			const target = {
				yaw: HEAD.yawRadians * Math.tanh(away.x / HEAD.reachPx),
				pitch: HEAD.pitchRadians * Math.tanh(away.y / HEAD.reachPx),
				pupilX: Math.tanh(away.x / PUPILS.reachPx),
				pupilY: Math.tanh(away.y / PUPILS.reachPx),
			}
			const headShare = shareToClose(HEAD.rate, seconds)
			const pupilShare = shareToClose(PUPILS.rate, seconds)
			head.yaw += (target.yaw - head.yaw) * headShare
			head.pitch += (target.pitch - head.pitch) * headShare
			pupilShift.x += (target.pupilX - pupilShift.x) * pupilShare
			pupilShift.y += (target.pupilY - pupilShift.y) * pupilShare

			tilt.rotation.set(
				head.pitch * aliveness,
				head.yaw * aliveness,
				-head.yaw * HEAD.rollPerYaw * aliveness,
			)
			eyes.pupils.forEach((voxel, index) => {
				const homeX = eyes.homes[index * 2]
				const homeY = eyes.homes[index * 2 + 1]
				rests[voxel * 3] = homeX + ((1 + pupilShift.x) / 2) * aliveness
				rests[voxel * 3 + 1] =
					homeY - pupilShift.y * PUPILS.risePixels * aliveness
			})
		},
	}
}

// How much of the gap to a target to close this frame, closing at `rate`
// per second whatever the frame rate: exponential smoothing.
function shareToClose(rate: number, seconds: number) {
	return 1 - Math.exp(-rate * seconds)
}
