import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

type ViewportFrameProps = {
	/** Places it in the stack: its z-index. */
	className?: string
	children: ReactNode
}

/**
 * A box fixed over the viewport, a hair inside its edges, clipping what
 * spills past and fading it out toward them. An image filling the whole
 * viewport reads to the browser as a background, which it leaves out of
 * the page's largest paint; one a hair smaller counts.
 */
export function ViewportFrame({ className, children }: ViewportFrameProps) {
	return (
		<Box
			className={cn(
				'pointer-events-none fixed inset-[1%]',
				'overflow-hidden edge-fade',
				className,
			)}
		>
			{children}
		</Box>
	)
}
