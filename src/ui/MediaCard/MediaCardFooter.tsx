import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

export function MediaCardFooter({ children }: { children: ReactNode }) {
	return <Box className='mt-auto pt-4'>{children}</Box>
}
