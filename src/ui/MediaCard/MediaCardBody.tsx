import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Stack } from '@/ui/primitives/Stack'
import { MEDIA_CARD_SIZES, type MediaCardSize } from '@/ui/MediaCard/mediaCardSizes'

export function MediaCardBody({ size, children }: { size: MediaCardSize; children: ReactNode }) {
	return <Stack className={cn('flex-1', MEDIA_CARD_SIZES[size].body)}>{children}</Stack>
}
