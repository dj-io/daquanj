import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

type StageProps = {
	/**
	 * Clip what spills out sideways, so a phone never scrolls across;
	 * off while something animates past the edges. Up and down is never
	 * clipped, so the hero's avatar can play above it.
	 */
	clip: boolean
	children: ReactNode
}

/**
 * A full-width section that a large animation can play over. Padded the
 * same above and below, so what it holds sits at the screen's centre.
 */
export function Stage({ clip, children }: StageProps) {
	return (
		<Box
			as='section'
			className={cn(
				'relative z-10 w-full',
				clip ? 'overflow-x-clip' : 'overflow-visible',
			)}
		>
			<Box
				className={cn(
					'mx-auto max-w-5xl space-y-12',
					'px-4 py-14 sm:px-6 md:py-28 lg:px-8',
				)}
			>
				{children}
			</Box>
		</Box>
	)
}
