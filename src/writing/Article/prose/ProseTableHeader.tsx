import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

/** A column heading in a post's table. */
export function ProseTableHeader({ className, ...props }: ComponentProps<'th'>) {
	return (
		<Box
			as='th'
			className={cn(
				'border-b border-border py-2 pr-4 font-semibold',
				className,
			)}
			{...props}
		/>
	)
}
