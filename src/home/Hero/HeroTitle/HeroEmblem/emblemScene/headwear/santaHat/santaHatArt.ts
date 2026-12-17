import type { PixelInk } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/PixelArt'

/**
 * How a layer's pixels move: with the head, along the flop as it bends,
 * or with the pom-pom on the flop's end.
 */
export type HatRig = 'head' | 'flop' | 'pomPom'

/**
 * One layer of the hat, drawn on the punk's grid (rows top down, `.`
 * where the layer is empty) and stood off the face as a relief: its
 * edge `edge` pixels proud of the punk's own pixels, swelling to `edge +
 * swell` where it's `reach` pixels in from its silhouette, round like
 * stuffed cloth.
 */
export type HatLayer = {
	rig: HatRig
	rows: string[]
	relief: { edge: number; swell: number; reach: number }
}

/**
 * A Santa hat for the punk, worn in place of its cap and sculpted in
 * layers, back to front. The velvet crown sits on the head under a
 * thick fur brim at the brow line. Its top folds over to the right and
 * hangs down behind the head as the flop, a crease of crushed pile
 * along the fold, and ends in a fur pom-pom at ear level. The flop's
 * spine runs down its middle from the fold, in the grid's columns and
 * rows; its last point is the pom-pom's centre. Inks are the punk's
 * black lacquer outline, red velvet, its crease and white fur.
 */
export const SANTA_HAT_ART = {
	palette: {
		k: { color: '#000000', finish: 'lacquer' },
		r: { color: '#a8131c', finish: 'velvet' },
		R: { color: '#5e0a12', finish: 'velvet' },
		f: { color: '#f4f0e8', finish: 'fur' },
	} as Record<string, PixelInk>,
	layers: [
		{
			rig: 'head',
			relief: { edge: 0.35, swell: 0.4, reach: 2 },
			rows: [
				'..........................',
				'..........................',
				'..........kkkk............',
				'........kkrrrrkk..........',
				'.......krrrrrrrrk.........',
				'......krrrrrrrrrrk........',
				'......krrrrrrrrrrk........',
			],
		},
		{
			rig: 'head',
			relief: { edge: 0.55, swell: 0.6, reach: 1.5 },
			rows: [
				'..........................',
				'..........................',
				'..........................',
				'..........................',
				'..........................',
				'..........................',
				'.....kffffffffffffk.......',
				'....kffffffffffffffk......',
				'....kffffffffffffffk......',
				'....kkk..........kkk......',
			],
		},
		{
			rig: 'flop',
			relief: { edge: 0.75, swell: 0.35, reach: 1.2 },
			rows: [
				'..........................',
				'..........kkkkkk..........',
				'.........krrrrrrkk........',
				'..........RRrrrrrrk.......',
				'............RRRrrrrk......',
				'...............RRrrrk.....',
				'.................krrrk....',
				'.................krrrk....',
				'..................krrk....',
				'..................krrk....',
				'..................krrk....',
			],
		},
		{
			rig: 'pomPom',
			relief: { edge: 0.9, swell: 0.6, reach: 1.5 },
			rows: [
				'..........................',
				'..........................',
				'..........................',
				'..........................',
				'..........................',
				'..........................',
				'..........................',
				'..........................',
				'..........................',
				'..........................',
				'...................kkkk...',
				'..................kffffk..',
				'..................kffffk..',
				'..................kffffk..',
				'..................kffffk..',
				'...................kkkk...',
			],
		},
	] as HatLayer[],
	/** Through the fold and down the flop; the last point is the pom-pom. */
	flopSpine: [
		{ column: 10.6, row: 2.2, width: 2 },
		{ column: 12.6, row: 2.4, width: 2 },
		{ column: 14.6, row: 2.8, width: 2.2 },
		{ column: 16.4, row: 3.6, width: 2.6 },
		{ column: 17.9, row: 4.9, width: 2.8 },
		{ column: 19, row: 6.6, width: 3 },
		{ column: 19.5, row: 8.4, width: 2.4 },
		{ column: 19.6, row: 10.1, width: 2 },
		{ column: 20.5, row: 12.5, width: 4 },
	],
}
