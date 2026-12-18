import type { ViewSize } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import { INTRO_STAGE } from '@/home/Hero/HeroTitle/HeroEmblem/introStage'

// Far enough that the art at rest reads flat, near enough that pixels flying
// toward the eye grow. Relative to the intro's coin, so the scene matches its
// prerendered poster at any screen size.
const EYE_DISTANCE_IN_COINS = 3.5

// In CSS pixels in front of the page.
export function eyeDistance(viewport: ViewSize) {
	return EYE_DISTANCE_IN_COINS * INTRO_STAGE.diameter(viewport)
}
