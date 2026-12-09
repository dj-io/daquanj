import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Text } from '@/ui/primitives/Text'
import { MEDIA_CARD_SIZES, type MediaCardSize } from '@/ui/MediaCard/mediaCardSizes'

/** The card's title. */
export function MediaCardTitle({ size, children }: { size: MediaCardSize; children: ReactNode }) {
	return (
		<Text
			as='h2'
			tone='default'
			weight='semibold'
			tight
			className={cn('mt-2', MEDIA_CARD_SIZES[size].title)}
		>
			{children}
		</Text>
	)
}
