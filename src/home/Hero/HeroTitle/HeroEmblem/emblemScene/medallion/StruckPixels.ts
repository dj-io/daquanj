import {
	Color,
	Group,
	InstancedMesh,
	Matrix4,
	MeshPhysicalMaterial,
	Object3D,
	Vector3,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { ArtCell } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/artCells'
import { FINISHES } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/finishes'
import type { MedallionLayer } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/MedallionLayer'
import type { PixelFinish } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/PixelArt'
import type {
	PixelScatter,
	ScatteredPixels,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/ScatteredPixels'
import { surfaceGrain } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/surfaceGrain'

const BEVEL = 0.04

const voxelPose = new Object3D()
const scattered: PixelScatter = {
	out: 0,
	flung: new Vector3(),
	tumbled: new Vector3(),
	swirled: 0,
}

function voxelMaterial(finish: PixelFinish) {
	const material = new MeshPhysicalMaterial(FINISHES[finish])
	if (finish === 'felt') {
		material.bumpMap = surfaceGrain(1)
		material.bumpScale = 0.8
	}
	return material
}

export class StruckPixels implements MedallionLayer {
	readonly name: string
	readonly rests: Float32Array
	readonly group = new Group()
	protected readonly meshes: InstancedMesh[]
	protected readonly meshOf: Uint8Array
	protected readonly slotOf: Uint16Array
	protected readonly restingColors: Color[]
	private readonly moving: number[]
	private readonly cube = new RoundedBoxGeometry(1, 1, 1, 2, BEVEL)

	constructor(name: string, cells: ArtCell[], moving: number[] = []) {
		this.name = name
		this.moving = moving
		this.rests = new Float32Array(cells.flatMap(({ x, y, z }) => [x, y, z]))
		const finishes = [...new Set(cells.map(({ ink }) => ink.finish))]
		this.meshes = finishes.map((finish) => {
			const count = cells.filter(({ ink }) => ink.finish === finish).length
			const mesh = new InstancedMesh(this.cube, voxelMaterial(finish), count)
			mesh.castShadow = mesh.receiveShadow = true
			// Scattered voxels leave the bounding sphere three computed at rest.
			mesh.frustumCulled = false
			return mesh
		})
		const filled = this.meshes.map(() => 0)
		const rest = new Matrix4()
		this.meshOf = new Uint8Array(cells.length)
		this.slotOf = new Uint16Array(cells.length)
		this.restingColors = cells.map(({ x, y, z, ink }, index) => {
			const which = finishes.indexOf(ink.finish)
			const slot = filled[which]++
			const color = new Color(ink.color)
			this.meshOf[index] = which
			this.slotOf[index] = slot
			this.meshes[which].setMatrixAt(slot, rest.makeTranslation(x, y, z))
			this.meshes[which].setColorAt(slot, color)
			return color
		})
		this.group.add(...this.meshes)
	}

	draw(posed: ScatteredPixels, from: number) {
		const voxels = this.rests.length / 3
		for (let voxel = 0; voxel < voxels; voxel++) {
			this.drawVoxel(posed, from, voxel)
		}
		for (const mesh of this.meshes) mesh.instanceMatrix.needsUpdate = true
	}

	drawMoving(posed: ScatteredPixels, from: number) {
		for (const voxel of this.moving) {
			this.drawVoxel(posed, from, voxel)
			this.meshes[this.meshOf[voxel]].instanceMatrix.needsUpdate = true
		}
	}

	dispose() {
		this.group.removeFromParent()
		this.cube.dispose()
		for (const { material } of this.meshes) {
			const physical = material as MeshPhysicalMaterial
			physical.bumpMap?.dispose()
			physical.dispose()
		}
	}

	private drawVoxel(posed: ScatteredPixels, from: number, voxel: number) {
		const { rests } = this
		const at = voxel * 3
		const { flung, tumbled, swirled } = posed.read(from + voxel, scattered)
		const x = rests[at] + flung.x
		const y = rests[at + 1] + flung.y
		const cos = Math.cos(swirled)
		const sin = Math.sin(swirled)
		voxelPose.position.set(
			x * cos - y * sin,
			x * sin + y * cos,
			rests[at + 2] + flung.z,
		)
		voxelPose.rotation.setFromVector3(tumbled)
		voxelPose.updateMatrix()
		const mesh = this.meshes[this.meshOf[voxel]]
		mesh.setMatrixAt(this.slotOf[voxel], voxelPose.matrix)
	}
}
