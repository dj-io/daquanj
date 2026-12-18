import type { ViewSize } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'

const SHARE_OF_VIEWPORT = { width: 0.72, height: 0.7 }
const LARGEST_PX = 440

// One sizing rule, in CSS for the page and in pixels for the scene, kept
// together so they can't drift.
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
}
