import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

type StageProps = {
	// Clips horizontal overflow so phones never scroll sideways; turn it off
	// while something animates past the edges. Vertical overflow is never
	// clipped, so the hero's avatar can play above.
	clip: boolean
	children: ReactNode
}

// Padded equally above and below, so its content sits at the screen's centre.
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
