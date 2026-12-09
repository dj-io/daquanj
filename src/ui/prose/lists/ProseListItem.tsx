import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

/** An item in a post's list. */
export function ProseListItem({ className, ...props }: ComponentProps<'li'>) {
	return (
		<Box
			as='li'
			className={cn(
				'pl-1 text-foreground/90',
				className,
			)}
			{...props}
		/>
	)
}
