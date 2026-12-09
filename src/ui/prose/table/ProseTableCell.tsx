import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

/** A cell in a post's table. */
export function ProseTableCell({ className, ...props }: ComponentProps<'td'>) {
	return (
		<Box
			as='td'
			className={cn(
				'border-b border-border/60 py-2 pr-4 text-muted-foreground',
				className,
			)}
			{...props}
		/>
	)
}
