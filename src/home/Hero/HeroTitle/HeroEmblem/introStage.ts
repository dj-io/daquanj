import type { ViewSize } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'

const SHARE_OF_VIEWPORT = { width: 0.72, height: 0.7 }
const LARGEST_PX = 440

export const INTRO_STAGE = {
	className:
		'absolute inset-0 m-auto ' +
		'h-[min(72vw,70svh,440px)] w-[min(72vw,70svh,440px)]',
	diameter: ({ width, height }: ViewSize) =>
		Math.min(
			SHARE_OF_VIEWPORT.width * width,
			SHARE_OF_VIEWPORT.height * height,
			LARGEST_PX,
		),
	posterBleed: 3.2,
	posterSizes: '(max-width: 768px) 90vw, 704px',
}
