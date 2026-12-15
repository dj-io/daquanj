import type { ViewSize } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import { INTRO_STAGE } from '@/home/Hero/HeroTitle/HeroEmblem/introStage'

// Far enough that the art at rest reads flat, near enough that pixels
// flying at the eye swell. Relative to the intro's coin, so the scene and
// the poster prerendered from it look the same at any screen size.
const EYE_DISTANCE_IN_COINS = 3.5

/** How far the eye sits in front of the page, in CSS pixels. */
export function eyeDistance(viewport: ViewSize) {
	return EYE_DISTANCE_IN_COINS * INTRO_STAGE.diameter(viewport)
}
