import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

type ViewportFrameProps = {
	className?: string
	children: ReactNode
}

// Chrome leaves an image that fills the whole viewport out of Largest
// Contentful Paint, so the frame sits just inside the viewport's edges.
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
