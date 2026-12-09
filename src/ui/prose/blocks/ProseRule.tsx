import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

/** A break between sections of a post. */
export function ProseRule({ className, ...props }: ComponentProps<'hr'>) {
	return (
		<Box
			as='hr'
			className={cn(
				'my-12 border-border/70',
				className,
			)}
			{...props}
		/>
	)
}
