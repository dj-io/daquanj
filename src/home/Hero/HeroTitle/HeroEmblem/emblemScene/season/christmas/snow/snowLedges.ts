import { COIN_GRID } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/coinGrid'

export type SnowLedge = {
	x: number
	top: number
	near: number
	far: number
	most: number
	on: 'pixel' | 'rim'
}

export type SnowSolid = {
	x: number
	y: number
	near: number
	far: number
	steady: boolean
}

const columnOf = (x: number, center: number) => Math.round(x + center)
const LAYERS = { pixel: 2, rim: 3 }

export function snowLedges(
	solids: SnowSolid[],
	radius: number,
	center: number,
) {
	const cellOf = (x: number, y: number, near: number, far: number) =>
		`${columnOf(x, center)},${Math.round(y)},${Math.sign(near + far)}`
	const taken = new Set(
		solids.map(({ x, y, near, far }) => cellOf(x, y, near, far)),
	)
	const ledges: SnowLedge[] = []
	for (const { x, y, near, far, steady } of solids) {
		if (!steady || taken.has(cellOf(x, y + 1, near, far))) continue
		const most = LAYERS.pixel
		ledges.push({ x, top: y + 0.5, near, far, most, on: 'pixel' })
	}
	const { face } = COIN_GRID
	for (let column = 0; column < 2 * center + 1; column++) {
		const x = column - center
		if (Math.abs(x) >= radius) continue
		const top = Math.sqrt(radius * radius - x * x)
		const most = LAYERS.rim
		ledges.push({ x, top, near: -face, far: face, most, on: 'rim' })
	}
	const byColumn = new Map<number, number[]>()
	ledges.forEach(({ x }, index) => {
		const column = columnOf(x, center)
		byColumn.set(column, [...(byColumn.get(column) ?? []), index])
	})
	return {
		ledges,
		byColumn,
		column: (x: number) => columnOf(x, center),
	}
}
