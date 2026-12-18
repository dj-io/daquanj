import type { Placement } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'

export type ViewSize = { width: number; height: number }

export type EmblemLayout = {
	viewport: () => ViewSize
	introStart: () => Placement
	slot: () => Placement
}
