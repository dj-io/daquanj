import { COIN_GRID } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/coinGrid'

/** Somewhere snow can settle: a pixel's or the rim's top, in pixels. */
export type SnowLedge = {
	x: number
	/** The height of its top, snow resting on it. */
	top: number
	/** The depth across the face it spans, front to back. */
	near: number
	far: number
	/** How many layers of snow it holds before more slides off. */
	most: number
	/** On a pixel, which a burst can scatter, or on the rim, which stays. */
	on: 'pixel' | 'rim'
}

/**
 * A pixel standing on a face, upright in the medallion's pixels: where
 * it is, the depth its top spans, and whether it stays put at rest, so
 * snow can settle on it, or swings, so snow only can't fall through it.
 */
export type SnowSolid = {
	x: number
	y: number
	near: number
	far: number
	steady: boolean
}

const columnOf = (x: number, center: number) => Math.round(x + center)
const LAYERS = { pixel: 2, rim: 3 }

/**
 * Where snow can settle on the medallion, upright in its own pixels: the
 * top of each steady solid with nothing on top of it, on either face,
 * and the rim's top edge over each of the art's columns. `byColumn`
 * lists them by the art's columns, `column` finds the one an x falls in;
 * `center` is where the art's grid puts the medallion's centre.
 */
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
