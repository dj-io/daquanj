import { Vector2 } from 'three'

/** A point of the chain at rest: where it is and what it weighs. */
export type ChainPoint = { x: number; y: number; mass: number }

/**
 * The chain at rest, root first, hanging under `gravity` straight down.
 * `sags`: how far gravity bends each joint from its sewn shape, in
 * radians, the root's first, were all that hangs off it held out level.
 * `springiness`: each joint's damping ratio, how much its swing rings.
 * `drag`: how much of its speed each point loses a second to the air.
 * `reaches`: how far from the centre each point may go.
 */
export type ChainBuild = {
	points: ChainPoint[]
	gravity: number
	sags: number[]
	springiness: number
	drag: number
	reaches: number[]
}

/** The acceleration at `point`, the chain's `index`th, into `out`. */
export type Field = (point: Vector2, index: number, out: Vector2) => Vector2

// Steps a second, whatever the frame rate: many times faster than the
// stiffest joint rings, so the integration stays true.
const STEPS_PER_SECOND = 240
// The rim, a cushion a point sinks into and is pushed back out of: per
// unit of mass, its stiffness and damping.
const RIM = { stiffness: 8000, damping: 120 }

const direction = new Vector2()
const outward = new Vector2()

// Into `out`: the direction a link at `angle` moves its far end as it
// turns, a quarter turn from it.
function across(angle: number, out: Vector2) {
	return out.set(-Math.sin(angle), Math.cos(angle))
}

// Solves `matrix` · x = `values` for x, into `values`: Gaussian
// elimination, without pivoting since the matrix is symmetric positive
// definite, as a mass matrix is.
function solve(matrix: Float64Array, values: Float64Array, size: number) {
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

/**
 * A soft chain of cloth in a plane, its root carried by whatever wears
 * it, its links rigid and its joints springs, swinging under the forces
 * on it. Solved exactly as an articulated body: each link's angle is the
 * state, and Lagrange's equations of motion, a mass matrix solve a step,
 * move them, so links never stretch and nothing drifts. Each joint is
 * sewn bent back from its rest by as much as gravity bends it there, so
 * at rest, under gravity, the chain hangs exactly as drawn.
 */
export class FlopChain {
	readonly points: Vector2[]
	private readonly links: number
	private readonly lengths: Float64Array
	private readonly masses: Float64Array
	/** Per link, the mass of every point past its start. */
	private readonly carried: Float64Array
	private readonly stiffnesses: Float64Array
	private readonly dampings: Float64Array
	private readonly sewn: Float64Array
	private readonly reaches: Float64Array
	private readonly drag: number
	private readonly restAngles: Float64Array
	private readonly angles: Float64Array
	private readonly spins: Float64Array
	private readonly root: Vector2
	private readonly forces: Vector2[]
	private readonly velocities: Vector2[]
	private readonly matrix: Float64Array
	private readonly values: Float64Array
	private readonly torques: Float64Array
	private readonly normals: Vector2[]

	constructor(build: ChainBuild) {
		const { points, gravity, sags, springiness, drag, reaches } = build
		const links = points.length - 1
		this.links = links
		this.drag = drag
		this.root = new Vector2(points[0].x, points[0].y)
		this.points = points.map(({ x, y }) => new Vector2(x, y))
		this.forces = points.map(() => new Vector2())
		this.velocities = points.map(() => new Vector2())
		this.normals = points.map(() => new Vector2())
		this.masses = Float64Array.from(points, ({ mass }) => mass)
		this.reaches = Float64Array.from(reaches)
		this.lengths = new Float64Array(links)
		this.restAngles = new Float64Array(links)
		this.carried = new Float64Array(links)
		for (let link = 0; link < links; link++) {
			const [from, to] = [points[link], points[link + 1]]
			this.lengths[link] = Math.hypot(to.x - from.x, to.y - from.y)
			this.restAngles[link] = Math.atan2(to.y - from.y, to.x - from.x)
			for (let index = link + 1; index <= links; index++) {
				this.carried[link] += points[index].mass
			}
		}
		this.angles = Float64Array.from(this.restAngles)
		this.spins = new Float64Array(links)
		this.stiffnesses = new Float64Array(links)
		this.dampings = new Float64Array(links)
		this.sewn = new Float64Array(links)
		for (let joint = 0; joint < links; joint++) {
			this.sew(points, joint, gravity, sags[joint], springiness)
		}
		this.matrix = new Float64Array(links * links)
		this.values = new Float64Array(links)
		this.torques = new Float64Array(links + 1)
	}

	/** Moves it `seconds` on, every point but its root pushed by `field`. */
	step(seconds: number, field: Field) {
		const steps = Math.max(1, Math.round(seconds * STEPS_PER_SECOND))
		const step = seconds / steps
		for (let index = 1; index <= steps; index++) {
			this.place()
			this.push(field)
			this.advance(step)
		}
		this.place()
	}

	// Each joint's stiffness, so gravity bends it its `sag` were the chain
	// beyond it held out level; how it's damped, by `springiness` of
	// critical for what swings on it; and the angle it's sewn at, bent
	// back from its rest by as much as gravity bends it there.
	private sew(
		points: ChainPoint[],
		joint: number,
		gravity: number,
		sag: number,
		springiness: number,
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
		this.dampings[joint] = 2 * springiness * Math.sqrt(stiffness * inertia)
		this.sewn[joint] = this.restAngles[joint] - before - torque / stiffness
	}

	// Each point from the root out along its links, and how fast it moves
	// against the root, into `points` and `velocities`.
	private place() {
		const { points, velocities, normals } = this
		points[0].copy(this.root)
		velocities[0].set(0, 0)
		for (let link = 0; link < this.links; link++) {
			const angle = this.angles[link]
			const length = this.lengths[link]
			const normal = across(angle, normals[link])
			direction.set(Math.cos(angle), Math.sin(angle))
			points[link + 1].copy(points[link]).addScaledVector(direction, length)
			velocities[link + 1]
				.copy(velocities[link])
				.addScaledVector(normal, length * this.spins[link])
		}
	}

	// The force on each point: the field; the air it moves through, at
	// rest against the coin; and the rim's cushion.
	private push(field: Field) {
		const { points, velocities, forces } = this
		for (let index = 1; index <= this.links; index++) {
			const mass = this.masses[index]
			field(points[index], index, forces[index])
			forces[index].addScaledVector(velocities[index], -this.drag)
			forces[index].multiplyScalar(mass)
			outward.copy(points[index])
			const over = outward.length() - this.reaches[index]
			if (over <= 0) continue
			outward.normalize()
			const closing = velocities[index].dot(outward)
			forces[index].addScaledVector(
				outward,
				-mass * (RIM.stiffness * over + RIM.damping * Math.max(closing, 0)),
			)
		}
	}

	// One step of Lagrange's equations for the links' angles: the mass
	// matrix times their angular accelerations is the forces on them, less
	// the swing each link's spin puts on the others. The joints' springs
	// and dampers are taken at the step's end, implicitly, so however
	// stiff they are it can't overshoot: (M + hC + h²K) ω' = Mω + hQ.
	private advance(step: number) {
		const { links, lengths, angles, spins, carried, matrix, values } = this
		this.jointTorques()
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
					lengths[row] * lengths[column] * carried[Math.max(row, column)]
				const apart = angles[row] - angles[column]
				const mass = share * Math.cos(apart)
				matrix[row * links + column] = mass
				values[row] +=
					mass * spins[column] -
					step * share * Math.sin(apart) * spins[column] ** 2
			}
		}
		this.stiffen(step)
		solve(matrix, values, links)
		for (let link = 0; link < links; link++) {
			spins[link] = values[link]
			angles[link] += spins[link] * step
		}
	}

	// Adds each joint's damping, times the step, and its stiffness, times
	// the step squared, to the mass matrix: a joint turns its own link one
	// way and the link before it the other.
	private stiffen(step: number) {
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

	// Each joint's spring, turning it toward its sewn angle; the root's
	// turns against the head.
	private jointTorques() {
		for (let joint = 0; joint < this.links; joint++) {
			const before = joint ? this.angles[joint - 1] : 0
			const bent = this.angles[joint] - before - this.sewn[joint]
			this.torques[joint] = -this.stiffnesses[joint] * bent
		}
		this.torques[this.links] = 0
	}
}
