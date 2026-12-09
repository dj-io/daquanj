import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Text } from '@/ui/primitives/Text'
import { MEDIA_CARD_SIZES, type MediaCardSize } from '@/ui/MediaCard/mediaCardSizes'

/** The card's summary, clamped to a few lines. */
export function MediaCardSummary({ size, children }: { size: MediaCardSize; children: ReactNode }) {
	return (
		<Text as='p' tone='muted' className={cn('mt-2', MEDIA_CARD_SIZES[size].summary)}>
			{children}
		</Text>
	)
}
