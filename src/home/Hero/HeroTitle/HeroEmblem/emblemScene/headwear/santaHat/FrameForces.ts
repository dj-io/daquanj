import { Quaternion, Vector2, Vector3 } from 'three'
import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'

// Inertial acceleration (pixels/s²) is soft-capped here with tanh: hop launches
// and landings happen within a single frame, and real fabric would give rather
// than take the full jolt.
const MOST_INERTIA = 1500
// Spreads a jolt over this many seconds instead of the single frame the motion
// is sampled at.
const JOLT_SECONDS = 0.03

const turn = new Quaternion()
const toFace = new Quaternion()
const spinAxis = new Vector3()
const lift = new Vector3()
const offset = new Vector3()

function softCap(felt: number) {
	return MOST_INERTIA * Math.tanh(felt / MOST_INERTIA)
}

// Accelerations felt by something riding the medallion's face, in the face's
// plane: gravity tilted into the face, the inertial pull opposite the
// medallion's acceleration, and the centrifugal pull ω² out from the spin axis.
// Measured from how the medallion actually moved over recent frames, so it
// works for any motion.
export class FrameForces {
	private readonly medallion: Medallion
	private readonly gravity: number
	private readonly positions = [new Vector3(), new Vector3(), new Vector3()]
	private readonly durations = [0, 0]
	private readonly rotation = new Quaternion()
	private readonly lastRotation = new Quaternion()
	private readonly inertia = new Vector2()
	private readonly spin = new Vector3()
	private readonly faceGravity = new Vector2()
	private samples = 0

	constructor(medallion: Medallion, gravity: number) {
		this.medallion = medallion
		this.gravity = gravity
	}

	measure(seconds: number) {
		const { medallion, positions, durations } = this
		medallion.updateMatrixWorld(true)
		if (seconds <= 0) return this.updateGravity()
		this.lastRotation.copy(this.rotation)
		medallion.spin.getWorldQuaternion(this.rotation)
		positions.push(positions.shift()!.copy(medallion.position))
		durations.push(seconds)
		durations.shift()
		this.samples++
		this.updateGravity()
		if (this.samples < 3) return
		this.updateInertia(seconds)
		this.updateSpin(seconds)
	}

	accelerationAt(point: Vector2, out: Vector2) {
		const { spin } = this
		offset.set(point.x, point.y, 0)
		const spun = spin.lengthSq()
		const along = spin.dot(offset)
		out.set(
			this.inertia.x + spun * point.x - spin.x * along,
			this.inertia.y + spun * point.y - spin.y * along,
		)
		const felt = out.length()
		if (felt > 0) out.multiplyScalar(softCap(felt) / felt)
		return out.add(this.faceGravity)
	}

	private updateGravity() {
		this.medallion.spin.getWorldQuaternion(toFace).invert()
		const sky = lift.set(0, -this.gravity, 0).applyQuaternion(toFace)
		this.faceGravity.set(sky.x, sky.y)
	}

	// Second difference of the last three positions, converted to face pixels and
	// negated, since inertia pulls against the acceleration.
	private updateInertia(seconds: number) {
		const [before, then, now] = this.positions
		const [first, second] = this.durations
		const speed = lift.subVectors(now, then).divideScalar(second)
		const earlier = offset.subVectors(then, before).divideScalar(first)
		const accelerated = speed
			.sub(earlier)
			.divideScalar((first + second) / 2)
			.applyQuaternion(toFace)
			.divideScalar(-this.medallion.scale.x)
		const share = 1 - Math.exp(-seconds / JOLT_SECONDS)
		this.inertia.x += (accelerated.x - this.inertia.x) * share
		this.inertia.y += (accelerated.y - this.inertia.y) * share
	}

	// Angular velocity from the rotation between the last two frames, as an axis
	// and angle.
	private updateSpin(seconds: number) {
		const step = turn.copy(this.lastRotation).invert().multiply(this.rotation)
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
