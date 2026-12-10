import {
	Color,
	CylinderGeometry,
	Group,
	InstancedMesh,
	Matrix4,
	Mesh,
	MeshPhysicalMaterial,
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

/** Every pixel cube, in one instanced mesh per finish. */
export type Voxels = {
	meshes: InstancedMesh[]
	meshOf: Uint8Array
	slotOf: Uint16Array
	restingColors: Color[]
}

export type Eyes = {
	pupils: number[]
	/** Each pupil's x then y looking hard left: it slides a pixel right. */
	homes: Float32Array
	blinking: number[]
	lidColor: Color
}

/**
 * Nested so each motion owns one transform: `group` places it on the
 * page, `tilt` turns it toward the pointer, `spin` plays the flips.
 */
export type Medallion = {
	group: Group
	tilt: Group
	spin: Group
	disc: Group
	voxels: Voxels
	/** x, y, z per voxel, in pixels of the art from the centre, y up. */
	rests: Float32Array
	count: number
	eyes: Eyes
	dispose: () => void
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

/** The punk struck on both faces of a grey, gold-rimmed disc, at rest. */
export function buildMedallion(): Medallion {
	const cells = punkCells()
	const cube = new RoundedBoxGeometry(1, 1, 1, 2, BEVEL)
	const voxels = castVoxels(cells, cube)
	const rests = new Float32Array(cells.flatMap(({ x, y, z }) => [x, y, z]))
	const { disc, parts } = strikeDisc()

	const spin = new Group()
	spin.add(disc, ...voxels.meshes)
	const tilt = new Group()
	tilt.add(spin)
	const group = new Group()
	group.add(tilt)

	return {
		group,
		tilt,
		spin,
		disc,
		voxels,
		rests,
		count: cells.length,
		eyes: findEyes(cells),
		dispose: () => {
			for (const part of [cube, ...parts]) part.dispose()
			for (const mesh of voxels.meshes) disposeMaterial(mesh.material)
		},
	}
}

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

function voxelMaterial(finish: PixelFinish) {
	const material = new MeshPhysicalMaterial(FINISHES[finish])
	if (finish === 'felt') {
		material.bumpMap = surfaceGrain(1)
		material.bumpScale = 0.8
	}
	return material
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
		homes: new Float32Array(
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
	return {
		disc,
		parts: [body, lipGeometry, face, rim, grain],
	}
}

function disposeMaterial(material: Material | Material[]) {
	for (const each of [material].flat()) {
		if (each instanceof MeshPhysicalMaterial) each.bumpMap?.dispose()
		each.dispose()
	}
}
