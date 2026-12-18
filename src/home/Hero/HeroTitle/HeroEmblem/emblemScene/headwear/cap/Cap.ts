import { CAP_PIXELS } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/cap/capPixels'
import { artCells } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/artCells'
import { StruckPixels } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/StruckPixels'

export class Cap extends StruckPixels {
	constructor() {
		super('cap', artCells(CAP_PIXELS))
	}
}
