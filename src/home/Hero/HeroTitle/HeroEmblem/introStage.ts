import type { ViewSize } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import type { Placement } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'

const SHARE_OF_VIEWPORT = { width: 0.72, height: 0.7 }
const LARGEST_PX = 440

export const INTRO_STAGE = {
	diameter: ({ width, height }: ViewSize) =>
		Math.min(
			SHARE_OF_VIEWPORT.width * width,
			SHARE_OF_VIEWPORT.height * height,
			LARGEST_PX,
		),
	placement: (): Placement => ({
		x: window.scrollX + window.innerWidth / 2,
		y: window.scrollY + window.innerHeight / 2,
		diameter: INTRO_STAGE.diameter({
			width: window.innerWidth,
			height: window.innerHeight,
		}),
	}),
}
