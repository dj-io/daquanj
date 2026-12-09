import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

/** A fenced code block in a post. */
export function ProseCodeBlock({ className, ...props }: ComponentProps<'pre'>) {
	return (
		<Box
			as='pre'
			className={cn(
				'my-8 overflow-x-auto rounded-lg bg-muted/70 px-4 py-4 text-[0.86rem] leading-6',
				className,
			)}
			{...props}
		/>
	)
}
