import type { PixelArt } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/PixelArt'
import { PUNK_INKS } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/avatar/punkInks'

/**
 * The punk's everyday cap, on the same grid as its bare head: a felt
 * crown with a white and gold front, its sides coming down either side
 * of the forehead, outlined in the punk's lacquer.
 */
export const CAP_PIXELS: PixelArt = {
	palette: PUNK_INKS,
	rows: [
		'..........................',
		'..........................',
		'..........................',
		'.........kkkkkkk..........',
		'........kwwggwwwk.........',
		'........kwwggwwwk.........',
		'.......kbbbbbbbbk.........',
		'......kbbbbbbbbbbk........',
		'......kbb.......bk........',
	],
}
