import type { MediaCardSize } from '@/ui/MediaCard/mediaCardSizes'

export const POST_CARD_VARIANTS: Record<
	'lead' | 'tile',
	{ size: MediaCardSize; coverSizes: string }
> = {
	lead: { size: 'lg', coverSizes: '(min-width: 768px) 768px, 100vw' },
	tile: { size: 'md', coverSizes: '(min-width: 768px) 384px, 50vw' },
}

export type PostCardVariant = keyof typeof POST_CARD_VARIANTS
