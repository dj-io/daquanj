import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

/** A bordered panel of link rows, ruled between. */
export function LinkList({ children }: { children: ReactNode }) {
	return (
		<Box className='overflow-hidden rounded-2xl border border-border bg-card'>
			{children}
		</Box>
	)
}
