import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

/**
 * What's left of a full-height column below the header: the page, and the
 * document's one `<main>`.
 */
export function PageBody({ children }: { children: ReactNode }) {
	return <Box as='main' className='flex-1 overflow-x-clip bg-background'>{children}</Box>
}
