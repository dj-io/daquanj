import {
	Color,
	Euler,
	InstancedMesh,
	Matrix4,
	MeshPhysicalMaterial,
	type BufferGeometry,
	type Object3D,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { FINISHES } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/finishes'
import { COIN_GRID } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/coinGrid'
import { surfaceGrain } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/surfaceGrain'
import type { SeededRandom } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/seededRandom'
import { furTuft } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/furTuft'
import type { HatVoxel } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/hatVoxels'

export type HatFinish = 'velvet' | 'fur' | 'lacquer'

type Shape = { turn: Matrix4; across: number; depth: number; whole: Matrix4 }

// Per finish: how far each pixel overlaps its neighbours so the cloth reads as
// one piece, random shade variation, and bump grain as [repeat, depth].
const CASTS = {
	velvet: { overlap: 1.04, shade: 0.045, grain: [2, 0.6] },
	fur: { overlap: 1.3, shade: 0.03, grain: [3, 1.1] },
	lacquer: { overlap: 1, shade: 0, grain: undefined },
}
// As few segments as still read as rounded: every pixel is drawn twice (front
// and back face) and again for its shadow.
const ROUNDING = {
	velvet: { bevel: 0.22, segments: 3 },
	lacquer: { bevel: 0.04, segments: 2 },
}
// Random turn, tip, size and height per fur tuft, so the trim reads as one
// fluffy mass rather than a row of balls.
const TUFT = { turn: 0.7, tip: 0.16, least: 0.94, most: 1.12, stand: 0.25 }

const sized = new Matrix4()
const flying = new Matrix4()

function castGeometry(finish: HatFinish): BufferGeometry {
	if (finish === 'fur') return furTuft()
	const { bevel, segments } = ROUNDING[finish]
	return new RoundedBoxGeometry(1, 1, 1, segments, bevel)
}

function castMaterial(finish: HatFinish) {
	const material = new MeshPhysicalMaterial(FINISHES[finish])
	const { grain } = CASTS[finish]
	if (!grain) return material
	const [repeat, depth] = grain
	material.bumpMap = surfaceGrain(repeat)
	material.bumpScale = depth
	return material
}

function shapeOf(
	finish: HatFinish,
	{ front }: HatVoxel,
	random: SeededRandom,
) {
	const turn = new Matrix4()
	let across = CASTS[finish].overlap
	let depth = front - COIN_GRID.face
	if (finish === 'fur') {
		across *= random(TUFT.least, TUFT.most)
		depth += random(-TUFT.stand, TUFT.stand)
		turn.makeRotationFromEuler(
			new Euler(
				random(-TUFT.tip, TUFT.tip),
				random(-TUFT.tip, TUFT.tip),
				random(-TUFT.turn, TUFT.turn),
			),
		)
	}
	const whole = turn.clone().multiply(sized.makeScale(across, across, depth))
	return { turn, across, depth, whole }
}

// Blends a pixel's own shape toward a plain cube as it scatters, so it flies
// like the avatar's pixels and grows back into the hat as it lands.
function scatteredShape({ turn, across, depth }: Shape, out: number) {
	const wide = across + (1 - across) * out
	const deep = depth + (1 - depth) * out
	return flying.copy(turn).multiply(sized.makeScale(wide, wide, deep))
}

// One instanced mesh per finish. Every pixel has two instances: front face and
// back.
export class HatCast {
	readonly voxels: number[]
	private readonly geometry: BufferGeometry
	private readonly material: MeshPhysicalMaterial
	private readonly mesh: InstancedMesh
	private readonly shapes: Shape[]

	constructor(finish: HatFinish, voxels: HatVoxel[], random: SeededRandom) {
		this.voxels = voxels.flatMap(({ ink }, index) =>
			ink.finish === finish ? [index] : [],
		)
		this.geometry = castGeometry(finish)
		this.material = castMaterial(finish)
		this.mesh = new InstancedMesh(
			this.geometry,
			this.material,
			this.voxels.length * 2,
		)
		const { shade } = CASTS[finish]
		this.shapes = this.voxels.map((index, slot) => {
			const color = new Color(voxels[index].ink.color)
			color.offsetHSL(0, 0, random(-shade, shade))
			this.mesh.setColorAt(slot * 2, color)
			this.mesh.setColorAt(slot * 2 + 1, color)
			return shapeOf(finish, voxels[index], random)
		})
		this.mesh.castShadow = this.mesh.receiveShadow = true
		this.mesh.frustumCulled = false
	}

	addTo(parent: Object3D) {
		parent.add(this.mesh)
	}

	place(slot: number, side: number, matrix: Matrix4, out = 0) {
		const shape = this.shapes[slot]
		matrix.multiply(out ? scatteredShape(shape, out) : shape.whole)
		this.mesh.setMatrixAt(slot * 2 + (side > 0 ? 0 : 1), matrix)
	}

	commit() {
		this.mesh.instanceMatrix.needsUpdate = true
	}

	dispose() {
		this.mesh.removeFromParent()
		this.geometry.dispose()
		this.material.bumpMap?.dispose()
		this.material.dispose()
	}
}
