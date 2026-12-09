import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

type StageProps = {
	/** Clip what spills out; off while something animates past the edges. */
	clip: boolean
	children: ReactNode
}

/** A full-width section that a large animation can play over. */
export function Stage({ clip, children }: StageProps) {
	return (
		<Box
			as='section'
			className={cn(
				'relative z-10 w-full',
				clip ? 'overflow-hidden md:overflow-auto' : 'overflow-visible',
			)}
		>
			<Box className='mx-auto max-w-5xl space-y-12 px-4 pt-16 pb-10 sm:px-6 md:pt-36 md:pb-20 lg:px-8'>
				{children}
			</Box>
		</Box>
	)
}
