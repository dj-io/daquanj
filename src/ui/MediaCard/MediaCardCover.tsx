import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import { MEDIA_CARD_SIZES, type MediaCardSize } from '@/ui/MediaCard/mediaCardSizes'

/** The card's cover frame, dark behind whatever fills it. */
export function MediaCardCover({ size, children }: { size: MediaCardSize; children: ReactNode }) {
	return (
		<Box className={cn('relative overflow-hidden bg-zinc-950', MEDIA_CARD_SIZES[size].cover)}>
			{children}
		</Box>
	)
}
