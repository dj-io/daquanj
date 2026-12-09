import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

/** Italic text in a post, set in the serif. */
export function ProseEmphasis({ className, ...props }: ComponentProps<'em'>) {
	return (
		<Box
			as='em'
			className={cn(
				'font-crimson italic',
				className,
			)}
			{...props}
		/>
	)
}
