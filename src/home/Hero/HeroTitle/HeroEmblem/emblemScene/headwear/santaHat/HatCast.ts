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

/** What the hat is made of: velvet, fur trim, the punk's lacquer outline. */
export type HatFinish = 'velvet' | 'fur' | 'lacquer'

/**
 * A pixel's own shape: how its clump is turned, how far it reaches
 * across, and how deep its column stands; and that, as one matrix.
 */
type Shape = { turn: Matrix4; across: number; depth: number; whole: Matrix4 }

// Per finish: how far each pixel overlaps its neighbours, so cloth reads
// as one piece; how far its shade strays from its ink, as real cloth's
// does from crushing and wear; and its pile or fibre, as grain repeating
// a pixel and how deep it reads.
const CASTS = {
	velvet: { overlap: 1.04, shade: 0.045, grain: [2, 0.6] },
	fur: { overlap: 1.3, shade: 0.03, grain: [3, 1.1] },
	lacquer: { overlap: 1, shade: 0, grain: undefined },
}
// How round a cube's edges are, and in how many segments: as few as
// still read round at the size it's drawn, since every pixel is drawn
// twice, once for each face, and again for its shadow. The velvet's soft
// bevel needs three; the lacquer's hairline one two, as the punk's own
// pixels have. Fur is a lumpy tuft of its own.
const ROUNDING = {
	velvet: { bevel: 0.22, segments: 3 },
	lacquer: { bevel: 0.04, segments: 2 },
}
// Each clump of fur turned, tipped, sized and standing out a little
// differently, so the trim reads as one fluffy mass, not a row of balls.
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

// A pixel's own shape: a column from the face to its front, a touch
// over a pixel across, and for fur, a clump turned and sized its own way.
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

// Into `flying`: the shape `out` of the way to a plain pixel, as a
// scattered pixel is, from its column at home.
function scatteredShape({ turn, across, depth }: Shape, out: number) {
	const wide = across + (1 - across) * out
	const deep = depth + (1 - depth) * out
	return flying.copy(turn).multiply(sized.makeScale(wide, wide, deep))
}

/**
 * The hat's pixels of one finish, cast as one instanced mesh, each
 * twice: on the front face and the back. Each pixel keeps its own shape
 * and shade; `place` stands it where it is now.
 */
export class HatCast {
	/** Which of the hat's pixels it casts, by their index. */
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

	/** Puts it on `parent`. */
	addTo(parent: Object3D) {
		parent.add(this.mesh)
	}

	/**
	 * Stands its `slot`th pixel at `matrix` on the front face (`side` 1)
	 * or the back (-1): in its own shape at home, and the further out it's
	 * scattered (`out`), the more a plain pixel, like the punk's, so it
	 * flies in as one and stands up into the hat as it lands.
	 */
	place(slot: number, side: number, matrix: Matrix4, out = 0) {
		const shape = this.shapes[slot]
		matrix.multiply(out ? scatteredShape(shape, out) : shape.whole)
		this.mesh.setMatrixAt(slot * 2 + (side > 0 ? 0 : 1), matrix)
	}

	/** Sends every pixel placed since the last frame to the GPU. */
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
