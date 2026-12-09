import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

/** A numbered list in a post. */
export function ProseNumberedList({ className, ...props }: ComponentProps<'ol'>) {
	return (
		<Box
			as='ol'
			className={cn(
				'my-5 list-decimal space-y-2 pl-6 text-[1.05rem] leading-7',
				className,
			)}
			{...props}
		/>
	)
}
