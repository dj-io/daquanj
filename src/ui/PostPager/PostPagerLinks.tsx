import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

export function PostPagerLinks({ children }: { children: ReactNode }) {
	return <Box className='grid grid-cols-2 gap-10'>{children}</Box>
}
