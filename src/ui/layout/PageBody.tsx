import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

export function PageBody({ children }: { children: ReactNode }) {
	return <Box className='flex-1 overflow-x-clip bg-background'>{children}</Box>
}
