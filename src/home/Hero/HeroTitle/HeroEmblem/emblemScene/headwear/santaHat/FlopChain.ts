import { Vector2 } from 'three'

export type ChainPoint = { x: number; y: number; mass: number }

// `sagRadians`: how far gravity bends each joint when the chain beyond it is
// held level; this sets each joint's stiffness.
export type ChainBuild = {
	points: ChainPoint[]
	gravity: number
	sagRadians: number[]
	dampingRatio: number
	drag: number
	maxRadii: number[]
}

export type AccelerationField = (
	point: Vector2,
	index: number,
	out: Vector2,
) => Vector2

// Fixed substeps per second, independent of frame rate and far above the
// stiffest joint's natural frequency, so the integration stays stable.
const STEPS_PER_SECOND = 240
// The rim pushes points back inside like a spring-damper. Values are per unit
// mass.
const RIM = { stiffness: 8000, damping: 120 }

const direction = new Vector2()
const outward = new Vector2()

function perpendicular(angle: number, out: Vector2) {
	return out.set(-Math.sin(angle), Math.cos(angle))
}

// Gaussian elimination without pivoting is safe here: a mass matrix is
// symmetric positive definite.
function solveSymmetric(
	matrix: Float64Array,
	values: Float64Array,
	size: number,
) {
	for (let column = 0; column < size; column++) {
		const pivot = matrix[column * size + column]
		for (let row = column + 1; row < size; row++) {
			const factor = matrix[row * size + column] / pivot
			for (let at = column; at < size; at++) {
				matrix[row * size + at] -= factor * matrix[column * size + at]
			}
			values[row] -= factor * values[column]
		}
	}
	for (let row = size - 1; row >= 0; row--) {
		let sum = values[row]
		for (let at = row + 1; at < size; at++) {
			sum -= matrix[row * size + at] * values[at]
		}
		values[row] = sum / matrix[row * size + row]
	}
}

// Articulated-body simulation of the hat's flop in the coin's plane. The state
// is each link's angle, advanced with Lagrange's equations (one mass-matrix
// solve per step), so links never stretch or drift. Each joint's preset angle
// is offset by the sag gravity causes there, so under gravity the chain hangs
// exactly as drawn.
export class FlopChain {
	readonly points: Vector2[]
	private readonly links: number
	private readonly lengths: Float64Array
	private readonly masses: Float64Array
	private readonly massBeyond: Float64Array
	private readonly stiffnesses: Float64Array
	private readonly dampings: Float64Array
	private readonly presetJointAngles: Float64Array
	private readonly maxRadii: Float64Array
	private readonly drag: number
	private readonly restAngles: Float64Array
	private readonly angles: Float64Array
	private readonly angularVelocities: Float64Array
	private readonly root: Vector2
	private readonly forces: Vector2[]
	private readonly velocities: Vector2[]
	private readonly matrix: Float64Array
	private readonly values: Float64Array
	private readonly torques: Float64Array
	private readonly normals: Vector2[]

	constructor(build: ChainBuild) {
		const { points, gravity, sagRadians, dampingRatio, drag, maxRadii } = build
		const links = points.length - 1
		this.links = links
		this.drag = drag
		this.root = new Vector2(points[0].x, points[0].y)
		this.points = points.map(({ x, y }) => new Vector2(x, y))
		this.forces = points.map(() => new Vector2())
		this.velocities = points.map(() => new Vector2())
		this.normals = points.map(() => new Vector2())
		this.masses = Float64Array.from(points, ({ mass }) => mass)
		this.maxRadii = Float64Array.from(maxRadii)
		this.lengths = new Float64Array(links)
		this.restAngles = new Float64Array(links)
		this.massBeyond = new Float64Array(links)
		for (let link = 0; link < links; link++) {
			const [from, to] = [points[link], points[link + 1]]
			this.lengths[link] = Math.hypot(to.x - from.x, to.y - from.y)
			this.restAngles[link] = Math.atan2(to.y - from.y, to.x - from.x)
			for (let index = link + 1; index <= links; index++) {
				this.massBeyond[link] += points[index].mass
			}
		}
		this.angles = Float64Array.from(this.restAngles)
		this.angularVelocities = new Float64Array(links)
		this.stiffnesses = new Float64Array(links)
		this.dampings = new Float64Array(links)
		this.presetJointAngles = new Float64Array(links)
		for (let joint = 0; joint < links; joint++) {
			this.tuneJoint(points, joint, gravity, sagRadians[joint], dampingRatio)
		}
		this.matrix = new Float64Array(links * links)
		this.values = new Float64Array(links)
		this.torques = new Float64Array(links + 1)
	}

	step(seconds: number, field: AccelerationField) {
		const steps = Math.max(1, Math.round(seconds * STEPS_PER_SECOND))
		const step = seconds / steps
		for (let index = 1; index <= steps; index++) {
			this.positionPoints()
			this.computeForces(field)
			this.integrate(step)
		}
		this.positionPoints()
	}

	// Stiffness is chosen so gravity bends the joint by `sag` with everything
	// past it held level. Damping is `dampingRatio` times critical for the
	// inertia it carries. The preset angle is offset by gravity's torque so the
	// chain rests as drawn.
	private tuneJoint(
		points: ChainPoint[],
		joint: number,
		gravity: number,
		sag: number,
		dampingRatio: number,
	) {
		const pivot = points[joint]
		let lever = 0
		let inertia = 0
		let torque = 0
		for (const { x, y, mass } of points.slice(joint + 1)) {
			const reach = Math.hypot(x - pivot.x, y - pivot.y)
			lever += mass * reach
			inertia += mass * reach * reach
			torque -= mass * gravity * (x - pivot.x)
		}
		const stiffness = (lever * gravity) / sag
		const before = joint ? this.restAngles[joint - 1] : 0
		this.stiffnesses[joint] = stiffness
		this.dampings[joint] = 2 * dampingRatio * Math.sqrt(stiffness * inertia)
		this.presetJointAngles[joint] =
			this.restAngles[joint] - before - torque / stiffness
	}

	private positionPoints() {
		const { points, velocities, normals } = this
		points[0].copy(this.root)
		velocities[0].set(0, 0)
		for (let link = 0; link < this.links; link++) {
			const angle = this.angles[link]
			const length = this.lengths[link]
			const normal = perpendicular(angle, normals[link])
			direction.set(Math.cos(angle), Math.sin(angle))
			points[link + 1].copy(points[link]).addScaledVector(direction, length)
			velocities[link + 1]
				.copy(velocities[link])
				.addScaledVector(normal, length * this.angularVelocities[link])
		}
	}

	// Drag is taken relative to the coin, so the flop settles when the coin is
	// still.
	private computeForces(field: AccelerationField) {
		const { points, velocities, forces } = this
		for (let index = 1; index <= this.links; index++) {
			const mass = this.masses[index]
			field(points[index], index, forces[index])
			forces[index].addScaledVector(velocities[index], -this.drag)
			forces[index].multiplyScalar(mass)
			outward.copy(points[index])
			const over = outward.length() - this.maxRadii[index]
			if (over <= 0) continue
			outward.normalize()
			const closing = velocities[index].dot(outward)
			forces[index].addScaledVector(
				outward,
				-mass * (RIM.stiffness * over + RIM.damping * Math.max(closing, 0)),
			)
		}
	}

	// Semi-implicit step of Lagrange's equations for the link angles. Joint
	// springs and dampers are evaluated at the end of the step, so stiff joints
	// can't overshoot: (M + hC + h²K) ω' = Mω + hQ.
	private integrate(step: number) {
		const { links, lengths, angles, angularVelocities, massBeyond } = this
		const { matrix, values } = this
		this.computeJointTorques()
		let pushedX = 0
		let pushedY = 0
		for (let link = links - 1; link >= 0; link--) {
			pushedX += this.forces[link + 1].x
			pushedY += this.forces[link + 1].y
			const normal = this.normals[link]
			const pushing = pushedX * normal.x + pushedY * normal.y
			const sprung = this.torques[link] - this.torques[link + 1]
			values[link] = step * (lengths[link] * pushing + sprung)
		}
		for (let row = 0; row < links; row++) {
			for (let column = 0; column < links; column++) {
				const share =
					lengths[row] * lengths[column] * massBeyond[Math.max(row, column)]
				const apart = angles[row] - angles[column]
				const mass = share * Math.cos(apart)
				matrix[row * links + column] = mass
				values[row] +=
					mass * angularVelocities[column] -
					step * share * Math.sin(apart) * angularVelocities[column] ** 2
			}
		}
		this.addJointResistance(step)
		solveSymmetric(matrix, values, links)
		for (let link = 0; link < links; link++) {
			angularVelocities[link] = values[link]
			angles[link] += angularVelocities[link] * step
		}
	}

	// A joint resists its own link one way and the previous link the other, so it
	// couples both in the matrix.
	private addJointResistance(step: number) {
		const { links, matrix } = this
		for (let joint = 0; joint < links; joint++) {
			const resist =
				step * this.dampings[joint] + step * step * this.stiffnesses[joint]
			matrix[joint * links + joint] += resist
			if (!joint) continue
			const before = joint - 1
			matrix[before * links + before] += resist
			matrix[joint * links + before] -= resist
			matrix[before * links + joint] -= resist
		}
	}

	private computeJointTorques() {
		for (let joint = 0; joint < this.links; joint++) {
			const before = joint ? this.angles[joint - 1] : 0
			const bent = this.angles[joint] - before - this.presetJointAngles[joint]
			this.torques[joint] = -this.stiffnesses[joint] * bent
		}
		this.torques[this.links] = 0
	}
}
