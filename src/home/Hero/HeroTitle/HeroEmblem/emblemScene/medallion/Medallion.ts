import {
	Color,
	CylinderGeometry,
	Group,
	InstancedMesh,
	Matrix4,
	Mesh,
	MeshPhysicalMaterial,
	Object3D,
	TorusGeometry,
	type BufferGeometry,
	type Material,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { FINISHES } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/finishes'
import { surfaceGrain } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/surfaceGrain'
import {
	PUNK_PIXELS,
	type PixelFinish,
	type PixelInk,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/punkPixels'

/** The medallion's centre and diameter on the viewport, in CSS pixels. */
export type Placement = { x: number; y: number; diameter: number }

/**
 * Per voxel, x, y and z in a row: how far it lands from rest when fully
 * scattered, in pixels of the art, and how far it tumbles, in radians.
 */
export type Scatter = { offsets: Float32Array; tumbles: Float32Array }

type Voxels = {
	meshes: InstancedMesh[]
	meshOf: Uint8Array
	slotOf: Uint16Array
	restingColors: Color[]
}

type Eyes = {
	pupils: number[]
	/** Each pupil's leftmost x, then y. */
	pupilHomes: Float32Array
	blinking: number[]
	lidColor: Color
}

type Cell = { x: number; y: number; z: number; ink: PixelInk }

// In pixels of the art. The back carries the punk too, so a flip shows
// it mirrored.
const THICKNESS = 1
const FACES = [THICKNESS / 2, -THICKNESS / 2]
const BEVEL = 0.04
const PUPIL_RISE = 0.14
const LIP = { tube: 0.28, inset: 0.3 }
const ROUND_SEGMENTS = 128
const LIP_TUBE_SEGMENTS = 16

const voxelPose = new Object3D()

// A front pupil gets an eye white behind it, so it has somewhere to
// slide across.
function punkCells(): Cell[] {
	const { rows, palette, center } = PUNK_PIXELS
	return FACES.flatMap((z) =>
		rows.flatMap((row, rowIndex) =>
			[...row].flatMap((key, column) => {
				const ink = palette[key]
				if (!ink) return []
				const x = column - center
				const cell = { x, y: center - rowIndex, z, ink }
				if (ink.eye !== 'pupil' || z < 0) return [cell]
				const white = { ...palette.o }
				return [
					{ ...cell, ink: white },
					{ ...cell, z: z + PUPIL_RISE, ink },
				]
			}),
		),
	)
}

function voxelMaterial(finish: PixelFinish) {
	const material = new MeshPhysicalMaterial(FINISHES[finish])
	if (finish === 'felt') {
		material.bumpMap = surfaceGrain(1)
		material.bumpScale = 0.8
	}
	return material
}

function castVoxels(cells: Cell[], cube: BufferGeometry): Voxels {
	const finishes = [...new Set(cells.map(({ ink }) => ink.finish))]
	const meshes = finishes.map((finish) => {
		const count = cells.filter(({ ink }) => ink.finish === finish).length
		const mesh = new InstancedMesh(cube, voxelMaterial(finish), count)
		mesh.castShadow = mesh.receiveShadow = true
		// Scattered voxels leave the bounds three measured at rest.
		mesh.frustumCulled = false
		return mesh
	})
	const filled = meshes.map(() => 0)
	const rest = new Matrix4()
	const meshOf = new Uint8Array(cells.length)
	const slotOf = new Uint16Array(cells.length)
	const restingColors = cells.map(({ x, y, z, ink }, index) => {
		const which = finishes.indexOf(ink.finish)
		const slot = filled[which]++
		const color = new Color(ink.color)
		meshOf[index] = which
		slotOf[index] = slot
		meshes[which].setMatrixAt(slot, rest.makeTranslation(x, y, z))
		meshes[which].setColorAt(slot, color)
		return color
	})
	return { meshes, meshOf, slotOf, restingColors }
}

function findEyes(cells: Cell[]): Eyes {
	const front = (index: number) => cells[index].z > 0
	const marked = (eye: string) =>
		cells.flatMap(({ ink }, index) =>
			ink.eye === eye && front(index) ? [index] : [],
		)
	const pupils = marked('pupil')
	return {
		pupils,
		pupilHomes: new Float32Array(
			pupils.flatMap((index) => [cells[index].x, cells[index].y]),
		),
		blinking: [...pupils, ...marked('white')],
		lidColor: new Color(PUNK_PIXELS.palette.s.color),
	}
}

function strikeDisc() {
	const { radius, ground } = PUNK_PIXELS
	const body = new CylinderGeometry(radius, radius, THICKNESS, ROUND_SEGMENTS)
	// A cylinder stands on y; turn it to face the eye along z.
	body.rotateX(Math.PI / 2)
	const lipGeometry = new TorusGeometry(
		radius - LIP.inset,
		LIP.tube,
		LIP_TUBE_SEGMENTS,
		ROUND_SEGMENTS,
	)
	const grain = surfaceGrain(6)
	const face = new MeshPhysicalMaterial({
		...FINISHES.face,
		color: ground,
		bumpMap: grain,
		roughnessMap: grain,
	})
	const gold = PUNK_PIXELS.palette.g.color
	const rim = new MeshPhysicalMaterial({ ...FINISHES.rim, color: gold })
	// A cylinder's material groups: its side, then its two caps.
	const parts: Mesh[] = [new Mesh(body, [rim, face, face])]
	for (const z of FACES) {
		const lip = new Mesh(lipGeometry, rim)
		lip.position.z = z
		parts.push(lip)
	}
	const disc = new Group()
	for (const part of parts) {
		part.castShadow = part.receiveShadow = true
		disc.add(part)
	}
	return { disc, resources: [body, lipGeometry, face, rim, grain] }
}

function disposeMaterial(material: Material | Material[]) {
	for (const each of [material].flat()) {
		if (each instanceof MeshPhysicalMaterial) each.bumpMap?.dispose()
		each.dispose()
	}
}

/**
 * The punk struck on both faces of a grey, gold-rimmed disc, its pixels
 * standing proud as cubes. Nested so each motion owns one transform: the
 * medallion itself is placed on the page, `tilt` turns toward the
 * pointer, `spin` plays the flips.
 */
export class Medallion extends Group {
	/** In pixels of the art. */
	readonly radius = PUNK_PIXELS.radius
	readonly tilt = new Group()
	readonly spin = new Group()
	readonly disc: Group
	/** x, y, z per voxel, in pixels of the art from the centre, y up. */
	readonly rests: Float32Array
	readonly count: number
	private readonly voxels: Voxels
	private readonly eyes: Eyes
	private readonly resources: { dispose: () => void }[]

	constructor() {
		super()
		const cells = punkCells()
		const cube = new RoundedBoxGeometry(1, 1, 1, 2, BEVEL)
		const { disc, resources } = strikeDisc()
		this.voxels = castVoxels(cells, cube)
		this.eyes = findEyes(cells)
		this.rests = new Float32Array(cells.flatMap(({ x, y, z }) => [x, y, z]))
		this.count = cells.length
		this.disc = disc
		this.resources = [cube, ...resources]
		this.spin.add(disc, ...this.voxels.meshes)
		this.tilt.add(this.spin)
		this.add(this.tilt)
	}

	/** Its radius on the page, in CSS pixels, at its current size. */
	get radiusOnPage() {
		return this.radius * this.scale.x
	}

	place({ x, y, diameter }: Placement) {
		this.position.set(x, -y, 0)
		this.scale.setScalar(diameter / (2 * this.radius))
	}

	/** In `slot`, upright, every pixel home. */
	restAt(slot: Placement) {
		this.place(slot)
		this.spin.rotation.set(0, 0, 0)
		this.disc.scale.setScalar(1)
		this.pose()
	}

	/**
	 * Poses each voxel `scatteredBy` of the way from rest (0) to fully
	 * scattered (1), swirled `swirl` radians round the centre at full
	 * scatter. With no `scatter`, every voxel rests.
	 */
	pose(
		scatter?: Scatter,
		scatteredBy: (voxel: number) => number = () => 0,
		swirl = 0,
	) {
		const { rests } = this
		const { meshes, meshOf, slotOf } = this.voxels
		for (let voxel = 0; voxel < this.count; voxel++) {
			const at = voxel * 3
			const amount = scatter ? scatteredBy(voxel) : 0
			const x = rests[at] + (scatter?.offsets[at] ?? 0) * amount
			const y = rests[at + 1] + (scatter?.offsets[at + 1] ?? 0) * amount
			const z = rests[at + 2] + (scatter?.offsets[at + 2] ?? 0) * amount
			const cos = Math.cos(swirl * amount)
			const sin = Math.sin(swirl * amount)
			voxelPose.position.set(x * cos - y * sin, x * sin + y * cos, z)
			voxelPose.rotation.set(
				(scatter?.tumbles[at] ?? 0) * amount,
				(scatter?.tumbles[at + 1] ?? 0) * amount,
				(scatter?.tumbles[at + 2] ?? 0) * amount,
			)
			voxelPose.updateMatrix()
			meshes[meshOf[voxel]].setMatrixAt(slotOf[voxel], voxelPose.matrix)
		}
		for (const mesh of meshes) mesh.instanceMatrix.needsUpdate = true
	}

	/** Slides each pupil `right` and `down` pixels from its leftmost spot. */
	shiftPupils(right: number, down: number) {
		const { pupils, pupilHomes } = this.eyes
		pupils.forEach((voxel, index) => {
			this.rests[voxel * 3] = pupilHomes[index * 2] + right
			this.rests[voxel * 3 + 1] = pupilHomes[index * 2 + 1] - down
		})
	}

	/** Shut, the eyes' pixels take the colour of the skin over them. */
	setEyesShut(shut: boolean) {
		const { meshes, meshOf, slotOf, restingColors } = this.voxels
		for (const voxel of this.eyes.blinking) {
			const mesh = meshes[meshOf[voxel]]
			const color = shut ? this.eyes.lidColor : restingColors[voxel]
			mesh.setColorAt(slotOf[voxel], color)
			if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
		}
	}

	dispose() {
		for (const resource of this.resources) resource.dispose()
		for (const mesh of this.voxels.meshes) disposeMaterial(mesh.material)
	}
}
