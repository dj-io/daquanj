import type { Placement } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'

export type ViewSize = { width: number; height: number }

// Each call measures the page afresh, so placements follow scrolling and
// reflow.
export type EmblemLayout = {
	viewport: () => ViewSize
	introStart: () => Placement
	slot: () => Placement
}
