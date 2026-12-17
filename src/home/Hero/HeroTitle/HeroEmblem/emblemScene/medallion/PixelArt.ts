/** What a pixel is made of: a finish in `medallion/finishes.ts`. */
export type PixelFinish =
	| 'lacquer'
	| 'enamel'
	| 'gold'
	| 'felt'
	| 'vinyl'
	| 'fuzz'
	| 'glass'
	| 'velvet'
	| 'fur'

/** One of the art's colours, and the material it's cast in. */
export type PixelInk = {
	color: string
	finish: PixelFinish
	/** Part of an eye: it blinks, and a pupil follows the pointer. */
	eye?: 'pupil' | 'white'
}

/**
 * Pixel art on the coin's grid: each row is one line of pixels, top
 * down, and each character an ink from `palette`; `.` leaves the coin's
 * grey ground showing.
 */
export type PixelArt = { rows: string[]; palette: Record<string, PixelInk> }
