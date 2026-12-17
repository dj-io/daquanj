import type { Placement } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'

export type ViewSize = { width: number; height: number }

/**
 * Where the page puts the emblem, measured fresh on every call: the
 * browser window's size, and the intro's stage and the avatar's slot as
 * placements on the page.
 */
export type EmblemLayout = {
	viewport: () => ViewSize
	introStart: () => Placement
	slot: () => Placement
}
