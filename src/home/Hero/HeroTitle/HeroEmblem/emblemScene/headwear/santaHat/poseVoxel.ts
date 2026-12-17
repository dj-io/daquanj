import type { HatVoxel } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/hatVoxels'
import type {
	CurvePoint,
	SpineCurve,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/SpineCurve'

/**
 * Where a pixel is in the face's plane, and how it's turned and
 * stretched there: a 2×2 matrix, row by row.
 */
export type VoxelPose = {
	x: number
	y: number
	xx: number
	xy: number
	yx: number
	yy: number
}

/** Where the pom-pom hangs, and the angle it hangs off its cord at. */
export type Hanging = { x: number; y: number; angle: number }

/**
 * What the hat's pixels ride on now, against how it was at rest: the
 * flop's spine and where its pom-pom hangs.
 */
export type Rigging = {
	spine: SpineCurve
	restSpine: SpineCurve
	pomPom: Hanging
	restPomPom: Hanging
}

// Cloth stretches along a bend's outside and gathers on its inside, but
// only so far.
const STRETCH = { least: 0.6, most: 1.8 }

const now: CurvePoint = { x: 0, y: 0, angle: 0, bend: 0 }
const then: CurvePoint = { x: 0, y: 0, angle: 0, bend: 0 }

/**
 * Into `out`: where `voxel` is now, carried by what it's rigged to. On
 * the head it stays put; on the pom-pom it turns with it; on the flop
 * it holds its place along and across the spine, turning as the spine
 * turns there and stretching as the cloth there does.
 */
export function poseVoxel(voxel: HatVoxel, rigging: Rigging, out: VoxelPose) {
	if (voxel.rig === 'head') return onHead(voxel, out)
	if (voxel.rig === 'pomPom') return onPomPom(voxel, rigging, out)
	return onFlop(voxel, rigging, out)
}

function onHead({ x, y }: HatVoxel, out: VoxelPose) {
	return setPose(out, [x, y], [1, 0, 0, 1])
}

// Fills `out` in place: it's posed for every pixel, every frame.
function setPose(
	out: VoxelPose,
	[x, y]: [number, number],
	[xx, xy, yx, yy]: [number, number, number, number],
) {
	out.x = x
	out.y = y
	out.xx = xx
	out.xy = xy
	out.yx = yx
	out.yy = yy
	return out
}

function onPomPom(
	{ x, y }: HatVoxel,
	{ pomPom, restPomPom }: Rigging,
	out: VoxelPose,
) {
	const turn = pomPom.angle - restPomPom.angle
	const [cos, sin] = [Math.cos(turn), Math.sin(turn)]
	const [dx, dy] = [x - restPomPom.x, y - restPomPom.y]
	return setPose(
		out,
		[pomPom.x + dx * cos - dy * sin, pomPom.y + dx * sin + dy * cos],
		[cos, -sin, sin, cos],
	)
}

// Turned from the spine's direction at rest to its direction now, and
// stretched along it between, by how much longer the cloth is there.
function onFlop(
	{ along, ahead, aside }: HatVoxel,
	{ spine, restSpine }: Rigging,
	out: VoxelPose,
) {
	spine.at(along, now)
	restSpine.at(along, then)
	const [cos, sin] = [Math.cos(now.angle), Math.sin(now.angle)]
	const [restCos, restSin] = [Math.cos(then.angle), Math.sin(then.angle)]
	const stretch = Math.min(
		STRETCH.most,
		Math.max(STRETCH.least, (1 - aside * now.bend) / (1 - aside * then.bend)),
	)
	return setPose(
		out,
		[now.x + ahead * cos - aside * sin, now.y + ahead * sin + aside * cos],
		[
			cos * stretch * restCos + sin * restSin,
			cos * stretch * restSin - sin * restCos,
			sin * stretch * restCos - cos * restSin,
			sin * stretch * restSin + cos * restCos,
		],
	)
}
