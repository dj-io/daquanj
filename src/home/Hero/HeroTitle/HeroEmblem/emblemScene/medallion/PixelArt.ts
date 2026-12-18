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
	eye?: 'pupil' | 'white'
}

export type PixelArt = { rows: string[]; palette: Record<string, PixelInk> }
