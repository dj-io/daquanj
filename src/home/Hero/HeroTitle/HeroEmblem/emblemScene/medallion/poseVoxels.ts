import { Object3D } from 'three'
import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/buildMedallion'

/**
 * Per voxel, x, y and z in a row: how far it lands from rest when fully
 * scattered, in pixels of the art, and how far it tumbles, in radians.
 */
export type Scatter = { offsets: Float32Array; tumbles: Float32Array }

const pose = new Object3D()

/**
 * Poses each voxel `scatteredBy` of the way from rest (0) to fully
 * scattered (1), swirled `swirl` radians round the centre at full scatter.
 * With no `scatter`, every voxel rests.
 */
export function poseVoxels(
	{ voxels, rests, count }: Medallion,
	scatter?: Scatter,
	scatteredBy: (voxel: number) => number = () => 0,
	swirl = 0,
) {
	for (let voxel = 0; voxel < count; voxel++) {
		const at = voxel * 3
		const amount = scatter ? scatteredBy(voxel) : 0
		const x = rests[at] + (scatter?.offsets[at] ?? 0) * amount
		const y = rests[at + 1] + (scatter?.offsets[at + 1] ?? 0) * amount
		const z = rests[at + 2] + (scatter?.offsets[at + 2] ?? 0) * amount
		const cos = Math.cos(swirl * amount)
		const sin = Math.sin(swirl * amount)
		pose.position.set(x * cos - y * sin, x * sin + y * cos, z)
		pose.rotation.set(
			(scatter?.tumbles[at] ?? 0) * amount,
			(scatter?.tumbles[at + 1] ?? 0) * amount,
			(scatter?.tumbles[at + 2] ?? 0) * amount,
		)
		pose.updateMatrix()
		const mesh = voxels.meshes[voxels.meshOf[voxel]]
		mesh.setMatrixAt(voxels.slotOf[voxel], pose.matrix)
	}
	for (const mesh of voxels.meshes) mesh.instanceMatrix.needsUpdate = true
}
