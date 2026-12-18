import type { HatVoxel } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/hatVoxels'
import type {
	CurvePoint,
	SpineCurve,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/SpineCurve'

// Position in the face's plane plus a row-major 2×2 rotation and stretch
// matrix.
export type VoxelPose = {
	x: number
	y: number
	xx: number
	xy: number
	yx: number
	yy: number
}

export type PomPomPose = { x: number; y: number; angle: number }

export type Rigging = {
	spine: SpineCurve
	pomPom: PomPomPose
	restPomPom: PomPomPose
}

// Cloth stretches on the outside of a bend and bunches on the inside, within
// these limits.
const STRETCH = { least: 0.6, most: 1.8 }

const now: CurvePoint = { x: 0, y: 0, angle: 0, bend: 0 }

// Runs for every pixel every frame, so it allocates nothing.
export function poseVoxel(voxel: HatVoxel, rigging: Rigging, out: VoxelPose) {
	if (voxel.rig === 'head') return poseOnHead(voxel, out)
	if (voxel.rig === 'pomPom') return poseOnPomPom(voxel, rigging, out)
	return poseOnFlop(voxel, rigging, out)
}

function poseOnHead({ x, y }: HatVoxel, out: VoxelPose) {
	return setPose(out, x, y, 1, 0, 0, 1)
}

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

function poseOnPomPom(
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

// Rotates from the spine's rest direction to its current one, stretching along
// it by how much the cloth lengthened at this offset.
function poseOnFlop(voxel: HatVoxel, { spine }: Rigging, out: VoxelPose) {
	const { along, ahead, aside, restCos, restSin, restBend } = voxel
	spine.pointAt(along, now)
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
