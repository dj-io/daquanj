import type { MediaCardSize } from '@/ui/MediaCard/mediaCardSizes'

/** How a post card is laid out: the big lead card, or a smaller tile. */
export const POST_CARD_VARIANTS: Record<
	'lead' | 'tile',
	{ size: MediaCardSize; coverSizes: string }
> = {
	lead: { size: 'lg', coverSizes: '(min-width: 768px) 768px, 100vw' },
	tile: { size: 'md', coverSizes: '(min-width: 768px) 384px, 50vw' },
}

/** A post card's layout. */
export type PostCardVariant = keyof typeof POST_CARD_VARIANTS
