import type { ReactNode } from 'react'
import { Stack } from '@/ui/primitives/Stack'

/** A column at least as tall as the viewport, on the page background. */
export function FullHeightColumn({ children }: { children: ReactNode }) {
	return <Stack className='min-h-dvh bg-background'>{children}</Stack>
}
