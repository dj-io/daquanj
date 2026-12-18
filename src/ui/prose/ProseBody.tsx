import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

export function ProseBody({ children }: { children: ReactNode }) {
	return <Box className='blog-prose mt-8'>{children}</Box>
}
