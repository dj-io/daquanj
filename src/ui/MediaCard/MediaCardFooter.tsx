import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

/** The card's last line, pinned to the bottom so card footers align. */
export function MediaCardFooter({ children }: { children: ReactNode }) {
	return <Box className='mt-auto pt-4'>{children}</Box>
}
