import type { PixelInk } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/PixelArt'

export type HatRig = 'head' | 'flop' | 'pomPom'

export type HatLayer = {
	rig: HatRig
	rows: string[]
	relief: { edge: number; swell: number; reach: number }
}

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
	// The last point is the pom-pom's centre.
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
