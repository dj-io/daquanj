import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

/** An ordered list of code lines in small monospace. */
export function CodeLines({ children }: { children: ReactNode }) {
	return (
		<Box as='ol' className='space-y-1.5 font-mono text-[13px] leading-6'>
			{children}
		</Box>
	)
}
