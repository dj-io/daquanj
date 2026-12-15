// The avatar JPG is 1884px square, drawn in 72px pixels on a grid that
// starts 36px in from its edge.
const IMAGE_PX = 1884
const PIXEL_PX = 72
const GRID_INSET_PX = 36

/** What a pixel is made of: a finish in `medallion/finishes.ts`. */
export type PixelFinish =
	| 'lacquer'
	| 'enamel'
	| 'gold'
	| 'felt'
	| 'vinyl'
	| 'fuzz'
	| 'glass'

/** One of the art's colours, and the material it's cast in. */
export type PixelInk = {
	color: string
	finish: PixelFinish
	/** Part of an eye: it blinks, and a pupil follows the pointer. */
	eye?: 'pupil' | 'white'
}

/**
 * The avatar as pixel art: each row is one line of pixels, top down, and
 * each character an ink from `palette`; `.` is the grey ground. The
 * medallion is the JPG's circle crop, so `radius` and `center` place the
 * grid inside it exactly as the image does. Each ink is cast in what a
 * real figure of it would be: lacquered outline, enamel whites, gold,
 * a felt cap, vinyl skin, a fuzzy beard and brows, glass pupils.
 */
export const PUNK_PIXELS = {
	ground: '#aaaaaa',
	/** The medallion's radius, in pixels. */
	radius: IMAGE_PX / 2 / PIXEL_PX,
	/** Where the medallion's centre falls on the grid, in pixels. */
	center: (IMAGE_PX / 2 - GRID_INSET_PX) / PIXEL_PX - 0.5,
	palette: {
		k: { color: '#000000', finish: 'lacquer' },
		w: { color: '#ffffff', finish: 'enamel' },
		g: { color: '#f0c96c', finish: 'gold' },
		b: { color: '#425381', finish: 'felt' },
		s: { color: '#7e5c50', finish: 'vinyl' },
		e: { color: '#1b1b1b', finish: 'fuzz' },
		d: { color: '#3b312f', finish: 'fuzz' },
		m: { color: '#523b33', finish: 'vinyl' },
		p: { color: '#000000', finish: 'glass', eye: 'pupil' },
		o: { color: '#ffffff', finish: 'enamel', eye: 'white' },
	} as Record<string, PixelInk>,
	rows: [
		'..........................',
		'..........................',
		'..........................',
		'.........kkkkkkk..........',
		'........kwwggwwwk.........',
		'........kwwggwwwk.........',
		'.......kbbbbbbbbk.........',
		'......kbbbbbbbbbbk........',
		'......kbbsssssssbk........',
		'.......kseesseessk........',
		'.......kspossposssk.......',
		'.......kssssssssssk.......',
		'.......kssskksssdk........',
		'.......kdsssssssdk........',
		'.......kdssmmsssdk........',
		'.......kddssssddsk........',
		'........kddddddssk........',
		'.........kdddddsgk........',
		'..........kksssgsk........',
		'...........kgggssk........',
		'...........ksssssk........',
		'...........kkkkkkk........',
		'..........................',
		'..........................',
		'..........................',
		'..........................',
	],
}
