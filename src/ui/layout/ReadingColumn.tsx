import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

export function ReadingColumn({ children }: { children: ReactNode }) {
	return (
		<Box as='article' className='mx-auto w-full max-w-3xl pb-28'>
			{children}
		</Box>
	)
}
