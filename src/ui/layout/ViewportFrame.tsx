import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

type ViewportFrameProps = {
	className?: string
	children: ReactNode
}

// Sits a hair inside the viewport's edges: an image filling the whole viewport
// reads to the browser as a background and is left out of the page's largest
// paint, while one a hair smaller counts.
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
