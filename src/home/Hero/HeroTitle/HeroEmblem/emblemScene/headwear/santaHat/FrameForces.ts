import { Quaternion, Vector2, Vector3 } from 'three'
import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'

// What it feels besides gravity, in the punk's pixels a second squared,
// eases off toward this: the hops' launches and landings land in one
// frame, and a real fabric would give rather than take all of it.
const MOST_INERTIA = 1500
// Seconds over which a jolt is felt, rather than in the one frame the
// motion's sampled at.
const JOLT_SECONDS = 0.03

const turn = new Quaternion()
const toFace = new Quaternion()
const spinAxis = new Vector3()
const lift = new Vector3()
const offset = new Vector3()

// Felt in full when slight, easing off toward `MOST_INERTIA`.
function eased(felt: number) {
	return MOST_INERTIA * Math.tanh(felt / MOST_INERTIA)
}

/**
 * What a thing riding on the medallion's face feels, in the face's own
 * plane and pixels, as the medallion moves: gravity, turned into the
 * face as it tilts; the pull opposite the way it's accelerated, from
 * hops and the move into its slot; and the fling outward as it turns, ω²
 * out from its axis. Measured from how the medallion actually moved over
 * the last frames, so it holds for any motion played on it.
 */
export class FrameForces {
	private readonly medallion: Medallion
	private readonly gravity: number
	private readonly places = [new Vector3(), new Vector3(), new Vector3()]
	private readonly durations = [0, 0]
	private readonly facing = new Quaternion()
	private readonly faced = new Quaternion()
	private readonly carried = new Vector2()
	private readonly spin = new Vector3()
	private readonly down = new Vector2()
	private measured = 0

	constructor(medallion: Medallion, gravity: number) {
		this.medallion = medallion
		this.gravity = gravity
	}

	/**
	 * Reads how the medallion moved over the last `seconds`; with none
	 * gone by, only which way is down.
	 */
	measure(seconds: number) {
		const { medallion, places, durations } = this
		medallion.updateMatrixWorld(true)
		if (seconds <= 0) return this.feelGravity()
		this.faced.copy(this.facing)
		medallion.spin.getWorldQuaternion(this.facing)
		places.push(places.shift()!.copy(medallion.position))
		durations.push(seconds)
		durations.shift()
		this.measured++
		this.feelGravity()
		if (this.measured < 3) return
		this.feelCarried(seconds)
		this.feelSpin(seconds)
	}

	/** Into `out`: the acceleration felt at `point` on the face. */
	at(point: Vector2, out: Vector2) {
		const { spin } = this
		offset.set(point.x, point.y, 0)
		const spun = spin.lengthSq()
		const along = spin.dot(offset)
		out.set(
			this.carried.x + spun * point.x - spin.x * along,
			this.carried.y + spun * point.y - spin.y * along,
		)
		const felt = out.length()
		if (felt > 0) out.multiplyScalar(eased(felt) / felt)
		return out.add(this.down)
	}

	// Gravity, turned into the face as the medallion now faces.
	private feelGravity() {
		this.medallion.spin.getWorldQuaternion(toFace).invert()
		const sky = lift.set(0, -this.gravity, 0).applyQuaternion(toFace)
		this.down.set(sky.x, sky.y)
	}

	// Its acceleration across the page, from its last three places, into
	// the face's pixels, felt the other way.
	private feelCarried(seconds: number) {
		const [before, then, now] = this.places
		const [first, second] = this.durations
		const speed = lift.subVectors(now, then).divideScalar(second)
		const earlier = offset.subVectors(then, before).divideScalar(first)
		const accelerated = speed
			.sub(earlier)
			.divideScalar((first + second) / 2)
			.applyQuaternion(toFace)
			.divideScalar(-this.medallion.scale.x)
		const share = 1 - Math.exp(-seconds / JOLT_SECONDS)
		this.carried.x += (accelerated.x - this.carried.x) * share
		this.carried.y += (accelerated.y - this.carried.y) * share
	}

	// How fast it turned since the last frame, about which axis of its
	// own: the turn from then to now, as an angle about an axis.
	private feelSpin(seconds: number) {
		const step = turn.copy(this.faced).invert().multiply(this.facing)
		if (step.w < 0) step.set(-step.x, -step.y, -step.z, -step.w)
		const angle = 2 * Math.acos(Math.min(1, step.w))
		const sine = Math.sqrt(Math.max(0, 1 - step.w * step.w))
		if (sine < 1e-6) {
			this.spin.set(0, 0, 0)
			return
		}
		spinAxis.set(step.x, step.y, step.z).divideScalar(sine)
		this.spin.copy(spinAxis).multiplyScalar(angle / seconds)
	}
}
