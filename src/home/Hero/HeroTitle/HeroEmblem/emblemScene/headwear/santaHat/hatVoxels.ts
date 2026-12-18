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

// A flop pixel is anchored to the spine at arc length `along`, offset `ahead`
// along it and `aside` across it (left positive).
export type HatVoxel = {
	rig: HatRig
	ink: PixelInk
	x: number
	y: number
	front: number
	along: number
	ahead: number
	aside: number
	// The spine's direction and bend at the anchor when at rest, precomputed so
	// posing doesn't sample the rest spine every frame.
	restCos: number
	restSin: number
	restBend: number
}

type Cell = { column: number; row: number; key: string }

// Relief only swells within this many pixels of the edge, so the edge-distance
// search stops here.
const DEEPEST = 4
// How far a fur tuft can extend past its pixel's front, including into
// neighbouring cells: HatCast and furTuft give each tuft a random height, lumps
// and overlap.
const FUR_REACH = 0.35
// Minimum depth gap between a moving pixel and a still one where they touch.
const CLEARANCE = 0.1
const OFF_SPINE = {
	along: 0,
	ahead: 0,
	aside: 0,
	restCos: 1,
	restSin: 0,
	restBend: 0,
}

const onSpine: CurvePoint = { x: 0, y: 0, angle: 0, bend: 0 }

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
				...(layer.rig === 'flop' ? spineAnchor(spine, x, y) : OFF_SPINE),
			}
		})
	})
	return separateMovingFromStill(sculpted)
}

function layerCells({ rows }: HatLayer): Cell[] {
	return rows.flatMap((line, row) =>
		[...line].flatMap((key, column) =>
			key === '.' ? [] : [{ column, row, key }],
		),
	)
}

// Rounded like stuffed cloth: height rises from `edge` at the silhouette to
// `edge + swell` at `reach` pixels in, along a quarter circle.
function reliefFront({ relief }: HatLayer, cell: Cell, filled: Set<string>) {
	const { edge, swell, reach } = relief
	const inward = Math.min(1, distanceFromEdge(cell, filled) / reach)
	return COIN_GRID.front + edge + swell * Math.sqrt(1 - (1 - inward) ** 2)
}

function distanceFromEdge({ column, row }: Cell, filled: Set<string>) {
	let nearest = DEEPEST + 1
	for (let across = -DEEPEST; across <= DEEPEST; across++) {
		for (let down = -DEEPEST; down <= DEEPEST; down++) {
			if (filled.has(`${column + across},${row + down}`)) continue
			nearest = Math.min(nearest, Math.hypot(across, down))
		}
	}
	return nearest - 1
}

function spineAnchor(spine: SpineCurve, x: number, y: number) {
	const along = spine.nearestArcLength(x, y)
	const { x: atX, y: atY, angle, bend } = spine.pointAt(along, onSpine)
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

// Moving pixels (flop, pom-pom) must never share a depth with the still head
// pixels they touch, or they flicker through each other as the flop sways. A
// moving pixel hidden at rest (sharing a cell with fur, or an outline over
// anything) sinks below every still pixel it touches; any other rises above
// them.
function separateMovingFromStill(voxels: HatVoxel[]) {
	const still = new Map<string, HatVoxel[]>()
	for (const voxel of voxels) {
		if (voxel.rig !== 'head') continue
		const key = cellKey(voxel.x, voxel.y)
		still.set(key, [...(still.get(key) ?? []), voxel])
	}
	return voxels.map((voxel) => {
		const touching = voxel.rig === 'head' ? [] : stillNeighbours(voxel, still)
		if (!touching.length) return voxel
		const sharing = still.get(cellKey(voxel.x, voxel.y)) ?? []
		const tucked =
			sharing.some(({ ink }) => ink.finish === 'fur') ||
			(sharing.length > 0 && voxel.ink.finish === 'lacquer')
		const under = Math.min(...touching.map((it) => it.front - furReach(it)))
		const over = Math.max(...touching.map((it) => it.front + furReach(it)))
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

function stillNeighbours(voxel: HatVoxel, still: Map<string, HatVoxel[]>) {
	const touching: HatVoxel[] = []
	for (let across = -1; across <= 1; across++) {
		for (let down = -1; down <= 1; down++) {
			const key = cellKey(voxel.x + across, voxel.y + down)
			touching.push(...(still.get(key) ?? []))
		}
	}
	return touching
}

function furReach({ ink }: HatVoxel) {
	return ink.finish === 'fur' ? FUR_REACH : 0
}
