import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

/** A page's padded content area: room for the header above, edges beside. */
export function PageGutter({ children }: { children: ReactNode }) {
	return <Box className='flex-1 px-5 pb-8 pt-24 sm:px-8 sm:pt-20'>{children}</Box>
}
