import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

/** A paragraph of a post. */
export function ProseParagraph({ className, ...props }: ComponentProps<'p'>) {
	return (
		<Box
			as='p'
			className={cn(
				'my-5 text-[1.05rem] leading-[1.7] text-foreground/90',
				className,
			)}
			{...props}
		/>
	)
}
