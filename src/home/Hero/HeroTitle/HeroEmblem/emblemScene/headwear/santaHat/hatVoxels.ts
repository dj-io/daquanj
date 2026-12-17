import { COIN_GRID } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/coinGrid'
import type { PixelInk } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/PixelArt'
import {
	SANTA_HAT_ART,
	type HatLayer,
	type HatRig,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/santaHatArt'
import type {
	CurvePoint,
	SpineCurve,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/SpineCurve'

/**
 * One pixel of the hat at rest, in the punk's pixels from the
 * medallion's centre, y up, and how it rides what it's rigged to. A
 * flop pixel is held at a place on the spine: `along` it, then `ahead`
 * along its direction there and `aside` across it, left positive.
 */
export type HatVoxel = {
	rig: HatRig
	ink: PixelInk
	x: number
	y: number
	/** How far its front stands out from the disc's middle. */
	front: number
	along: number
	ahead: number
	aside: number
	/**
	 * Which way the spine runs where it's held, at rest, as that angle's
	 * cosine and sine, and how sharply it bends there: read once, so
	 * posing it needn't read the spine at rest every frame.
	 */
	restCos: number
	restSin: number
	restBend: number
}

type Cell = { column: number; row: number; key: string }

// Further in from its silhouette than this, in pixels, a pixel's depth
// isn't looked for: no layer swells over a wider reach.
const DEEPEST = 4
// Where a pixel off the flop is held: nowhere on the spine, unturned.
const OFF_SPINE = {
	along: 0,
	ahead: 0,
	aside: 0,
	restCos: 1,
	restSin: 0,
	restBend: 0,
}

const onSpine: CurvePoint = { x: 0, y: 0, angle: 0, bend: 0 }

/**
 * The Santa hat's pixels, every layer back to front, each standing out
 * as its layer's relief says and held to the flop's `spine` at rest
 * where it hangs from it. `center` is where the medallion's centre falls
 * on the punk's grid.
 */
export function hatVoxels(center: number, spine: SpineCurve): HatVoxel[] {
	const { layers, palette } = SANTA_HAT_ART
	return layers.flatMap((layer) => {
		const cells = layerCells(layer)
		const filled = new Set(cells.map(({ column, row }) => `${column},${row}`))
		return cells.map((cell): HatVoxel => {
			const x = cell.column - center
			const y = center - cell.row
			return {
				rig: layer.rig,
				ink: palette[cell.key],
				x,
				y,
				front: reliefFront(layer, cell, filled),
				...(layer.rig === 'flop' ? holdOn(spine, x, y) : OFF_SPINE),
			}
		})
	})
}

function layerCells({ rows }: HatLayer): Cell[] {
	return rows.flatMap((line, row) =>
		[...line].flatMap((key, column) =>
			key === '.' ? [] : [{ column, row, key }],
		),
	)
}

// Round like stuffed cloth: from its edge height at the silhouette,
// swelling in a quarter circle to its full height `reach` pixels in.
function reliefFront({ relief }: HatLayer, cell: Cell, filled: Set<string>) {
	const { edge, swell, reach } = relief
	const inward = Math.min(1, depthIn(cell, filled) / reach)
	return COIN_GRID.front + edge + swell * Math.sqrt(1 - (1 - inward) ** 2)
}

// How far in from the layer's silhouette a pixel lies: a pixel on the
// edge is 0, one beside it 1.
function depthIn({ column, row }: Cell, filled: Set<string>) {
	let nearest = DEEPEST + 1
	for (let across = -DEEPEST; across <= DEEPEST; across++) {
		for (let down = -DEEPEST; down <= DEEPEST; down++) {
			if (filled.has(`${column + across},${row + down}`)) continue
			nearest = Math.min(nearest, Math.hypot(across, down))
		}
	}
	return nearest - 1
}

// Where on the spine a pixel at (`x`, `y`) hangs: its nearest place on
// it, how far it sits ahead of and beside that place, and which way the
// spine runs and bends there.
function holdOn(spine: SpineCurve, x: number, y: number) {
	const along = spine.nearest(x, y)
	const { x: atX, y: atY, angle, bend } = spine.at(along, onSpine)
	const [dx, dy] = [x - atX, y - atY]
	const [cos, sin] = [Math.cos(angle), Math.sin(angle)]
	return {
		along,
		ahead: dx * cos + dy * sin,
		aside: dy * cos - dx * sin,
		restCos: cos,
		restSin: sin,
		restBend: bend,
	}
}
