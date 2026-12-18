import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

// Pinned to the bottom, so footers line up across cards.
export function MediaCardFooter({ children }: { children: ReactNode }) {
	return <Box className='mt-auto pt-4'>{children}</Box>
}
