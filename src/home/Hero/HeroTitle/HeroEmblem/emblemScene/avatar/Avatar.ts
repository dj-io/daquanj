import { Color } from 'three'
import { BARE_HEAD_PIXELS } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/avatar/bareHeadPixels'
import {
	artCells,
	type ArtCell,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/artCells'
import { StruckPixels } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/StruckPixels'

// How far a pupil stands out from the eye white behind it, in pixels.
const PUPIL_RISE = 0.14

// A front pupil gets an eye white behind it, so it has somewhere to
// slide across.
function headCells(): ArtCell[] {
	const { palette } = BARE_HEAD_PIXELS
	return artCells(BARE_HEAD_PIXELS).flatMap((cell) => {
		if (cell.ink.eye !== 'pupil' || cell.z < 0) return [cell]
		return [
			{ ...cell, ink: palette.o },
			{ ...cell, z: cell.z + PUPIL_RISE },
		]
	})
}

// The front face's pixels of an eye's part.
function eyePart(cells: ArtCell[], part: 'pupil' | 'white') {
	return cells.flatMap(({ ink, z }, index) =>
		ink.eye === part && z > 0 ? [index] : [],
	)
}

/**
 * The punk's bare head, struck on both faces of the medallion, for its
 * headwear to sit on: its eyes blink, and its pupils slide to follow
 * whatever it looks at.
 */
export class Avatar extends StruckPixels {
	private readonly pupils: number[]
	/** Each pupil's leftmost x, then y. */
	private readonly pupilHomes: Float32Array
	private readonly blinking: number[]
	private readonly lidColor = new Color(BARE_HEAD_PIXELS.palette.s.color)

	constructor() {
		const cells = headCells()
		super('avatar', cells)
		this.pupils = eyePart(cells, 'pupil')
		this.pupilHomes = new Float32Array(
			this.pupils.flatMap((index) => [cells[index].x, cells[index].y]),
		)
		this.blinking = [...this.pupils, ...eyePart(cells, 'white')]
	}

	/** Slides each pupil `right` and `down` pixels from its leftmost spot. */
	shiftPupils(right: number, down: number) {
		this.pupils.forEach((voxel, index) => {
			this.rests[voxel * 3] = this.pupilHomes[index * 2] + right
			this.rests[voxel * 3 + 1] = this.pupilHomes[index * 2 + 1] - down
		})
	}

	/** Shut, the eyes' pixels take the colour of the skin over them. */
	setEyesShut(shut: boolean) {
		const { meshes, meshOf, slotOf, restingColors } = this
		for (const voxel of this.blinking) {
			const mesh = meshes[meshOf[voxel]]
			const color = shut ? this.lidColor : restingColors[voxel]
			mesh.setColorAt(slotOf[voxel], color)
			if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
		}
	}
}
