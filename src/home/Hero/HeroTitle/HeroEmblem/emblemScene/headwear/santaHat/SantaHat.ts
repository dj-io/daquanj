import { Euler, Group, Matrix4, Quaternion, Vector2, Vector3 } from 'three'
import { COIN_GRID } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/coinGrid'
import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import type { MedallionLayer } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/MedallionLayer'
import type {
	PixelScatter,
	ScatteredPixels,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/ScatteredPixels'
import { seededRandom } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/seededRandom'
import type { Gust } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/gust/Gust'
import { FlopChain } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/FlopChain'
import { FrameForces } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/FrameForces'
import { HatCast } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/HatCast'
import { SpineCurve } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/SpineCurve'
import {
	hatVoxels,
	type HatVoxel,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/hatVoxels'
import {
	poseVoxel,
	type PomPomPose,
	type Rigging,
	type VoxelPose,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/poseVoxel'
import { SANTA_HAT_ART } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/santaHatArt'

// Earth's gravity in pixels/s², at roughly 1.6 cm per pixel at head size.
const GRAVITY = 600
// Cloth mass per pixel of width, the pom-pom's mass, each joint's sag in
// radians (root first), the damping ratio, and air drag (a hat falls no faster
// than about 2.5 m/s).
const FLOP = {
	clothPerPixel: 0.25,
	pomPom: 1.2,
	sagRadians: [0.2, 0.3, 0.4, 0.45, 0.45, 0.45, 0.4, 0.6],
	dampingRatio: 0.3,
	drag: 4,
}
// How far inside the medallion's radius the flop must stay.
const RIM = { inset: 0.6, clearance: 0.5 }
// Pointer wind: reach in pixels, push per unit of pointer speed, maximum push,
// and decay per second.
const WIND = { reach: 30, push: 1.2, most: 240, decay: 4 }
const SEED = 1225

const pose: VoxelPose = { x: 0, y: 0, xx: 1, xy: 0, yx: 0, yy: 1 }
const end = { x: 0, y: 0, angle: 0, bend: 0 }
const placed = new Matrix4()
const tumbled = new Matrix4()
const tumbling = new Euler()
const scattered: PixelScatter = {
	out: 0,
	flung: new Vector3(),
	tumbled: new Vector3(),
	swirled: 0,
}
const turned = new Quaternion()
const scratch = new Vector3()
const breeze = new Vector2()
// Front face, then back: the order the medallion stores pixel positions in.
const SIDES = [1, -1]

function flopChainBuild(center: number, radius: number) {
	const spine = SANTA_HAT_ART.flopSpine
	const last = spine.length - 1
	return {
		points: spine.map(({ column, row, width }, index) => ({
			x: column - center,
			y: center - row,
			mass: index === last ? FLOP.pomPom : width * FLOP.clothPerPixel,
		})),
		gravity: GRAVITY,
		sagRadians: FLOP.sagRadians,
		dampingRatio: FLOP.dampingRatio,
		drag: FLOP.drag,
		maxRadii: spine.map(
			({ width }) => radius - RIM.inset - width / 2 - RIM.clearance,
		),
	}
}

function columnCenterZ({ front }: HatVoxel, side: number) {
	return (side * (COIN_GRID.face + front)) / 2
}

function restPositions(voxels: HatVoxel[]) {
	return new Float32Array(
		voxels.flatMap((voxel) =>
			SIDES.flatMap((side) => {
				return [voxel.x, voxel.y, columnCenterZ(voxel, side)]
			}),
		),
	)
}

function scatteredMatrix(
	pose: VoxelPose,
	z: number,
	{ flung, tumbled: tumble, swirled }: PixelScatter,
	out: Matrix4,
) {
	const cos = Math.cos(swirled)
	const sin = Math.sin(swirled)
	const x = pose.x + flung.x
	const y = pose.y + flung.y
	out.set(
		pose.xx, pose.xy, 0, x * cos - y * sin,
		pose.yx, pose.yy, 0, x * sin + y * cos,
		0, 0, 1, z + flung.z,
		0, 0, 0, 1,
	)
	if (!tumble.lengthSq()) return out
	tumbling.setFromVector3(tumble)
	return out.multiply(tumbled.makeRotationFromEuler(tumbling))
}

// The Santa hat, on both faces of the coin. The crown and brim are fixed to the
// head; the flop is a physics chain driven by gravity, the medallion's motion
// and pointer wind, and its pixels follow the chain's spine.
export class SantaHat implements MedallionLayer {
	readonly name = 'santaHat'
	readonly voxels: HatVoxel[]
	readonly rests: Float32Array
	readonly group = new Group()
	private readonly medallion: Medallion
	private readonly forces: FrameForces
	private readonly chain: FlopChain
	private readonly spinePoints: Vector2[]
	private readonly rigging: Rigging
	private readonly casts: HatCast[]
	private readonly wind = { at: new Vector2(), blowing: new Vector2() }

	constructor(medallion: Medallion) {
		this.medallion = medallion
		this.forces = new FrameForces(medallion, GRAVITY)
		const { center, radius } = medallion
		this.chain = new FlopChain(flopChainBuild(center, radius))
		this.spinePoints = this.chain.points.slice(0, -1)
		const restSpine = new SpineCurve()
		const spine = new SpineCurve()
		restSpine.fit(this.spinePoints)
		spine.fit(this.spinePoints)
		const restPomPom = this.pomPomPose(restSpine, { x: 0, y: 0, angle: 0 })
		this.rigging = { spine, pomPom: { ...restPomPom }, restPomPom }
		this.voxels = hatVoxels(center, restSpine)
		this.rests = restPositions(this.voxels)
		const random = seededRandom(SEED)
		this.casts = (['velvet', 'fur', 'lacquer'] as const).map((finish) => {
			const cast = new HatCast(finish, this.voxels, random)
			cast.addTo(this.group)
			return cast
		})
	}

	applyWind({ x, y, vx, vy }: Gust) {
		const { spin, scale } = this.medallion
		const at = spin.worldToLocal(scratch.set(x, y, 0))
		this.wind.at.set(at.x, at.y)
		spin.getWorldQuaternion(turned).invert()
		const blowing = scratch.set(vx, vy, 0).applyQuaternion(turned)
		this.wind.blowing.set(blowing.x, blowing.y).divideScalar(scale.x)
	}

	step(seconds: number) {
		this.forces.measure(seconds)
		this.wind.blowing.multiplyScalar(Math.exp(-WIND.decay * seconds))
		this.chain.step(seconds, (point, _, out) =>
			this.forces.accelerationAt(point, out).add(this.windAt(point)),
		)
		this.rigging.spine.fit(this.spinePoints)
		this.pomPomPose(this.rigging.spine, this.rigging.pomPom)
	}

	// Runs every frame for every pixel, so it allocates nothing.
	draw(posed: ScatteredPixels, from: number) {
		for (const cast of this.casts) {
			const indices = cast.voxels
			for (let slot = 0; slot < indices.length; slot++) {
				const index = indices[slot]
				const voxel = this.voxels[index]
				poseVoxel(voxel, this.rigging, pose)
				for (let face = 0; face < SIDES.length; face++) {
					const side = SIDES[face]
					posed.read(from + index * 2 + face, scattered)
					const z = columnCenterZ(voxel, side)
					const matrix = scatteredMatrix(pose, z, scattered, placed)
					cast.place(slot, side, matrix, scattered.out)
				}
			}
			cast.commit()
		}
	}

	dispose() {
		this.group.removeFromParent()
		for (const cast of this.casts) cast.dispose()
	}

	private pomPomPose(spine: SpineCurve, out: PomPomPose) {
		const { points } = this.chain
		const cord = points[points.length - 2]
		const pomPom = points[points.length - 1]
		spine.pointAt(spine.length, end)
		out.x = end.x + pomPom.x - cord.x
		out.y = end.y + pomPom.y - cord.y
		out.angle = Math.atan2(pomPom.y - cord.y, pomPom.x - cord.x)
		return out
	}

	private windAt(point: Vector2) {
		const away = point.distanceTo(this.wind.at)
		const reached = Math.max(0, 1 - away / WIND.reach)
		return breeze
			.copy(this.wind.blowing)
			.multiplyScalar(WIND.push * reached)
			.clampLength(0, WIND.most)
	}
}
