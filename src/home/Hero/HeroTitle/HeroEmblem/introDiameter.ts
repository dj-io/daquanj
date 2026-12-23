import type { ViewSize } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'

const SHARE_OF_VIEWPORT = { width: 0.72, height: 0.7 }
const LARGEST_PX = 440

export function introDiameter({ width, height }: ViewSize) {
	return Math.min(
		SHARE_OF_VIEWPORT.width * width,
		SHARE_OF_VIEWPORT.height * height,
		LARGEST_PX,
	)
}
