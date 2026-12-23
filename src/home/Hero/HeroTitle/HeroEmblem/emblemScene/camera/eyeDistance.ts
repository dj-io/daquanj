import type { ViewSize } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import { introDiameter } from '@/home/Hero/HeroTitle/HeroEmblem/introDiameter'

const EYE_DISTANCE_IN_COINS = 3.5

export function eyeDistance(viewport: ViewSize) {
	return EYE_DISTANCE_IN_COINS * introDiameter(viewport)
}
