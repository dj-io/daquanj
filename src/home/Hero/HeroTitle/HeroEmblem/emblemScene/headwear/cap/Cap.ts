import { CAP_PIXELS } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/cap/capPixels'
import { artCells } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/artCells'
import { StruckPixels } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/StruckPixels'

/**
 * The punk's everyday cap, struck on both faces of the medallion over
 * its bare head: it holds still, and scatters and comes home with the
 * avatar's pixels.
 */
export class Cap extends StruckPixels {
	constructor() {
		super('cap', artCells(CAP_PIXELS))
	}
}
