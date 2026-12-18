import type { ViewSize } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import { INTRO_STAGE } from '@/home/Hero/HeroTitle/HeroEmblem/introStage'

const EYE_DISTANCE_IN_COINS = 3.5

export function eyeDistance(viewport: ViewSize) {
	return EYE_DISTANCE_IN_COINS * INTRO_STAGE.diameter(viewport)
}
