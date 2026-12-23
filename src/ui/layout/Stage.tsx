import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

export function Stage({ children }: { children: ReactNode }) {
	return (
		<Box as='section' className='relative z-10 w-full overflow-x-clip'>
			<Box
				className={
					'mx-auto max-w-5xl space-y-12 ' +
					'px-4 py-14 sm:px-6 md:py-28 lg:px-8'
				}
			>
				{children}
			</Box>
		</Box>
	)
}
