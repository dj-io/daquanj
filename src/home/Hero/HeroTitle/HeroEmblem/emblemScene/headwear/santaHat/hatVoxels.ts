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
// How far past its front a pixel may reach into its own cell or the next:
// a fur tuft stands taller or shorter than its column, lumps, and spills
// over its neighbours, as HatCast and furTuft shape it; cloth and lacquer
// keep to their columns.
const FUR_FLUFF = 0.35
// The height kept between a pixel that moves and one that holds still
// where they meet, so their faces never touch.
const CLEARANCE = 0.1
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
 * where it hangs from it, then settled clear of the head's where the
 * flop and pom-pom meet them. `center` is where the medallion's centre
 * falls on the punk's grid.
 */
export function hatVoxels(center: number, spine: SpineCurve): HatVoxel[] {
	const { layers, palette } = SANTA_HAT_ART
	const sculpted = layers.flatMap((layer) => {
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
	return settleWhereTheyMeet(sculpted)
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

// Where the flop or pom-pom, which move, meet the head's pixels, which
// hold still, their faces mustn't meet at one height, or as the flop
// sways they cut through each other and flicker. So each moving pixel
// touching still ones, in its cell or the eight round it, settles
// clear of them all: under them if it's hidden at rest, sharing its
// cell with fur, or an outline sharing one with anything; else over.
// Tucked under, it still stands off the punk's own pixels.
function settleWhereTheyMeet(voxels: HatVoxel[]) {
	const still = new Map<string, HatVoxel[]>()
	for (const voxel of voxels) {
		if (voxel.rig !== 'head') continue
		const key = cellKey(voxel.x, voxel.y)
		still.set(key, [...(still.get(key) ?? []), voxel])
	}
	return voxels.map((voxel) => {
		const touching = voxel.rig === 'head' ? [] : touchingStill(voxel, still)
		if (!touching.length) return voxel
		const sharing = still.get(cellKey(voxel.x, voxel.y)) ?? []
		const tucked =
			sharing.some(({ ink }) => ink.finish === 'fur') ||
			(sharing.length > 0 && voxel.ink.finish === 'lacquer')
		const under = Math.min(...touching.map((it) => it.front - fluff(it)))
		const over = Math.max(...touching.map((it) => it.front + fluff(it)))
		const front = tucked
			? Math.max(
					COIN_GRID.front + CLEARANCE,
					Math.min(voxel.front, under - CLEARANCE),
				)
			: Math.max(voxel.front, over + CLEARANCE)
		return { ...voxel, front }
	})
}

function cellKey(x: number, y: number) {
	return `${x},${y}`
}

// The still pixels in `voxel`'s cell and the eight round it.
function touchingStill(voxel: HatVoxel, still: Map<string, HatVoxel[]>) {
	const touching: HatVoxel[] = []
	for (let across = -1; across <= 1; across++) {
		for (let down = -1; down <= 1; down++) {
			const key = cellKey(voxel.x + across, voxel.y + down)
			touching.push(...(still.get(key) ?? []))
		}
	}
	return touching
}

// How far past its front a still pixel may reach.
function fluff({ ink }: HatVoxel) {
	return ink.finish === 'fur' ? FUR_FLUFF : 0
}
