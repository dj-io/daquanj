import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

/** Inline code in a post. */
export function ProseCode({ className, ...props }: ComponentProps<'code'>) {
	return (
		<Box
			as='code'
			className={cn(
				'rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[0.86em] text-foreground',
				className,
			)}
			{...props}
		/>
	)
}
