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
	type Hanging,
	type Rigging,
	type VoxelPose,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/poseVoxel'
import { SANTA_HAT_ART } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/santaHatArt'

// In the punk's pixels a second squared: a pixel is about 1.6cm at a
// head's size, so this is the earth's.
const GRAVITY = 600
// The flop: its cloth's weight for each pixel of its width, the
// pom-pom's on its end; how far gravity bends each joint, root first;
// how much they ring; and the air's drag on it, about a hat's, which
// falls no faster than 2.5 m/s.
const FLOP = {
	clothPerPixel: 0.25,
	pomPom: 1.2,
	sags: [0.2, 0.3, 0.4, 0.45, 0.45, 0.45, 0.4, 0.6],
	springiness: 0.3,
	drag: 4,
}
// The rim's inner edge, in from the medallion's radius, and the room
// the flop's edge keeps from it.
const RIM = { inset: 0.6, clearance: 0.5 }
// The pointer's air, the same that blows the snow: how far it reaches,
// in pixels, about a diameter and a bit; how hard it pushes for its
// speed, never harder than a breeze; and how fast it dies away.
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
// The faces a pixel is struck on, front then back, as the medallion lists
// them: `side` 1 and -1.
const SIDES = [1, -1]

// The flop's chain, from the art's spine: light cloth along it, the
// pom-pom heavy on its end, each point kept inside the rim by as much
// as its width.
function flopBuild(center: number, radius: number) {
	const spine = SANTA_HAT_ART.flopSpine
	const last = spine.length - 1
	return {
		points: spine.map(({ column, row, width }, index) => ({
			x: column - center,
			y: center - row,
			mass: index === last ? FLOP.pomPom : width * FLOP.clothPerPixel,
		})),
		gravity: GRAVITY,
		sags: FLOP.sags,
		springiness: FLOP.springiness,
		drag: FLOP.drag,
		reaches: spine.map(
			({ width }) => radius - RIM.inset - width / 2 - RIM.clearance,
		),
	}
}

// Where a pixel's column stands on a face: centred between the disc's
// face and its front, on the front (`side` 1) or the back (-1).
function columnCentre({ front }: HatVoxel, side: number) {
	return (side * (COIN_GRID.face + front)) / 2
}

// Where each pixel rests on the medallion, front face then back, x, y,
// z in a row: the medallion scatters them from here.
function restingColumns(voxels: HatVoxel[]) {
	return new Float32Array(
		voxels.flatMap((voxel) =>
			SIDES.flatMap((side) => {
				return [voxel.x, voxel.y, columnCentre(voxel, side)]
			}),
		),
	)
}

// Into `out`: a pixel posed at `pose`, its column centred `z` out from
// the disc, where the medallion's last pose left it: flung from there,
// swirled round the centre, tumbled about itself.
function placeScattered(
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

/**
 * The punk's Santa hat, worn in place of its cap on both faces of the
 * coin. The crown and its fur brim sit on the head; the flop hangs off
 * the fold, a chain of cloth swinging under the gravity, hops, turns and
 * breeze it feels in the face's plane, its pixels carried along its
 * spine as it bends, the pom-pom swinging on its end. Worn on the
 * medallion, its pixels scatter and come home with the avatar's; `step`
 * moves the cloth, and the medallion's next pose draws it.
 */
export class SantaHat implements MedallionLayer {
	readonly name = 'santaHat'
	/** Its pixels at rest. */
	readonly voxels: HatVoxel[]
	readonly rests: Float32Array
	readonly group = new Group()
	private readonly medallion: Medallion
	private readonly forces: FrameForces
	private readonly chain: FlopChain
	/** The chain's points up to the pom-pom: the flop's spine. */
	private readonly flop: Vector2[]
	private readonly rigging: Rigging
	private readonly casts: HatCast[]
	private readonly wind = { at: new Vector2(), blowing: new Vector2() }

	constructor(medallion: Medallion) {
		this.medallion = medallion
		this.forces = new FrameForces(medallion, GRAVITY)
		const { center, radius } = medallion
		this.chain = new FlopChain(flopBuild(center, radius))
		this.flop = this.chain.points.slice(0, -1)
		const restSpine = new SpineCurve()
		const spine = new SpineCurve()
		restSpine.fit(this.flop)
		spine.fit(this.flop)
		const restPomPom = this.hangPomPom(restSpine, { x: 0, y: 0, angle: 0 })
		this.rigging = { spine, pomPom: { ...restPomPom }, restPomPom }
		this.voxels = hatVoxels(center, restSpine)
		this.rests = restingColumns(this.voxels)
		const random = seededRandom(SEED)
		this.casts = (['velvet', 'fur', 'lacquer'] as const).map((finish) => {
			const cast = new HatCast(finish, this.voxels, random)
			cast.addTo(this.group)
			return cast
		})
	}

	/** Air from the pointer, in the scene: it stirs the flop near it. */
	blow({ x, y, vx, vy }: Gust) {
		const { spin, scale } = this.medallion
		const at = spin.worldToLocal(scratch.set(x, y, 0))
		this.wind.at.set(at.x, at.y)
		spin.getWorldQuaternion(turned).invert()
		const blowing = scratch.set(vx, vy, 0).applyQuaternion(turned)
		this.wind.blowing.set(blowing.x, blowing.y).divideScalar(scale.x)
	}

	/** Moves the cloth `seconds` on, as the medallion has moved. */
	step(seconds: number) {
		this.forces.measure(seconds)
		this.wind.blowing.multiplyScalar(Math.exp(-WIND.decay * seconds))
		this.chain.step(seconds, (point, _, out) =>
			this.forces.at(point, out).add(this.breezeAt(point)),
		)
		this.rigging.spine.fit(this.flop)
		this.hangPomPom(this.rigging.spine, this.rigging.pomPom)
	}

	// Each pixel where its rig carries it, then as far out as the
	// medallion's last pose scattered it, front face and back. Runs every
	// frame for every pixel, so its loops build nothing.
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
					const z = columnCentre(voxel, side)
					const matrix = placeScattered(pose, z, scattered, placed)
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

	// Into `out`: where the pom-pom hangs off the end of the flop laid
	// along `spine`, as far off it as the chain's last link is long.
	private hangPomPom(spine: SpineCurve, out: Hanging) {
		const { points } = this.chain
		const cord = points[points.length - 2]
		const pomPom = points[points.length - 1]
		spine.at(spine.length, end)
		out.x = end.x + pomPom.x - cord.x
		out.y = end.y + pomPom.y - cord.y
		out.angle = Math.atan2(pomPom.y - cord.y, pomPom.x - cord.x)
		return out
	}

	private breezeAt(point: Vector2) {
		const away = point.distanceTo(this.wind.at)
		const reached = Math.max(0, 1 - away / WIND.reach)
		return breeze
			.copy(this.wind.blowing)
			.multiplyScalar(WIND.push * reached)
			.clampLength(0, WIND.most)
	}
}
