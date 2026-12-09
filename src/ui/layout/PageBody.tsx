import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

/** What's left of a full-height column below the header: the page. */
export function PageBody({ children }: { children: ReactNode }) {
	return <Box className='flex-1 overflow-x-clip bg-background'>{children}</Box>
}
