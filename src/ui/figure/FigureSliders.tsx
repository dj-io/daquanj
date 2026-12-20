import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

export function FigureSliders({ children }: { children: ReactNode }) {
	return (
		<Box className='grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4'>
			{children}
		</Box>
	)
}
