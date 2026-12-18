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

export type PixelInk = {
	color: string
	finish: PixelFinish
	// Blinks, and a pupil also follows the pointer.
	eye?: 'pupil' | 'white'
}

// Rows run top to bottom; each character is a key in `palette`, and `.` leaves
// the coin's ground showing.
export type PixelArt = { rows: string[]; palette: Record<string, PixelInk> }
