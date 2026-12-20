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

export type HatVoxel = {
	rig: HatRig
	ink: PixelInk
	x: number
	y: number
	front: number
	along: number
	ahead: number
	aside: number
	restCos: number
	restSin: number
	restBend: number
}

type Cell = { column: number; row: number; key: string }

type Neighbour = { across: number; down: number; distance: number }

const DEEPEST = 4
const GRID_STRIDE = 1024
const NEIGHBOURS_NEAREST_FIRST = neighboursNearestFirst()
const FUR_REACH = 0.35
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
		const filled = new Set(cells.map(({ column, row }) => gridKey(column, row)))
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

function reliefFront({ relief }: HatLayer, cell: Cell, filled: Set<number>) {
	const { edge, swell, reach } = relief
	const inward = Math.min(1, distanceFromEdge(cell, filled) / reach)
	return COIN_GRID.front + edge + swell * Math.sqrt(1 - (1 - inward) ** 2)
}

function distanceFromEdge({ column, row }: Cell, filled: Set<number>) {
	const empty = NEIGHBOURS_NEAREST_FIRST.find(
		({ across, down }) => !filled.has(gridKey(column + across, row + down)),
	)
	return (empty?.distance ?? DEEPEST + 1) - 1
}

function gridKey(column: number, row: number) {
	return (row + DEEPEST) * GRID_STRIDE + column + DEEPEST
}

function neighboursNearestFirst(): Neighbour[] {
	const reach = Array.from({ length: 2 * DEEPEST + 1 }, (_, at) => at - DEEPEST)
	return reach
		.flatMap((across) =>
			reach.map((down) => ({ across, down, distance: Math.hypot(across, down) })),
		)
		.sort((a, b) => a.distance - b.distance)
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
