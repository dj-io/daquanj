import type { Placement } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/placeMedallion'

export type ViewSize = { width: number; height: number }

/** Where the page puts the emblem, measured fresh on every call. */
export type EmblemLayout = {
	viewport: () => ViewSize
	introStart: () => Placement
	slot: () => Placement
}
