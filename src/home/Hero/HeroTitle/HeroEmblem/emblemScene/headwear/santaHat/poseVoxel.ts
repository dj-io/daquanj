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
 * What the hat's pixels ride on now: the flop's spine, and where its
 * pom-pom hangs against where it hung at rest. Each pixel knows its own
 * place on the spine at rest.
 */
export type Rigging = {
	spine: SpineCurve
	pomPom: Hanging
	restPomPom: Hanging
}

// Cloth stretches along a bend's outside and gathers on its inside, but
// only so far.
const STRETCH = { least: 0.6, most: 1.8 }

const now: CurvePoint = { x: 0, y: 0, angle: 0, bend: 0 }

/**
 * Into `out`: where `voxel` is now, carried by what it's rigged to. On
 * the head it stays put; on the pom-pom it turns with it; on the flop
 * it holds its place along and across the spine, turning as the spine
 * turns there and stretching as the cloth there does. Called for every
 * pixel every frame, so it builds nothing.
 */
export function poseVoxel(voxel: HatVoxel, rigging: Rigging, out: VoxelPose) {
	if (voxel.rig === 'head') return onHead(voxel, out)
	if (voxel.rig === 'pomPom') return onPomPom(voxel, rigging, out)
	return onFlop(voxel, rigging, out)
}

function onHead({ x, y }: HatVoxel, out: VoxelPose) {
	return setPose(out, x, y, 1, 0, 0, 1)
}

// Fills `out` in place: where it is, then its matrix row by row.
function setPose(
	out: VoxelPose,
	x: number,
	y: number,
	xx: number,
	xy: number,
	yx: number,
	yy: number,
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
	const cos = Math.cos(turn)
	const sin = Math.sin(turn)
	const dx = x - restPomPom.x
	const dy = y - restPomPom.y
	return setPose(
		out,
		pomPom.x + dx * cos - dy * sin,
		pomPom.y + dx * sin + dy * cos,
		cos,
		-sin,
		sin,
		cos,
	)
}

// Turned from the spine's direction at rest to its direction now, and
// stretched along it between, by how much longer the cloth is there.
function onFlop(voxel: HatVoxel, { spine }: Rigging, out: VoxelPose) {
	const { along, ahead, aside, restCos, restSin, restBend } = voxel
	spine.at(along, now)
	const cos = Math.cos(now.angle)
	const sin = Math.sin(now.angle)
	const stretch = Math.min(
		STRETCH.most,
		Math.max(STRETCH.least, (1 - aside * now.bend) / (1 - aside * restBend)),
	)
	return setPose(
		out,
		now.x + ahead * cos - aside * sin,
		now.y + ahead * sin + aside * cos,
		cos * stretch * restCos + sin * restSin,
		cos * stretch * restSin - sin * restCos,
		sin * stretch * restCos - cos * restSin,
		sin * stretch * restSin + cos * restCos,
	)
}
