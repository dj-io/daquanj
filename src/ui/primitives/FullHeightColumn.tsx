import type { ReactNode } from 'react'
import { Stack } from '@/ui/primitives/Stack'

export function FullHeightColumn({ children }: { children: ReactNode }) {
	return <Stack className='min-h-dvh bg-background'>{children}</Stack>
}
