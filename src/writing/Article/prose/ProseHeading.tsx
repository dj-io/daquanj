import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Text } from '@/ui/primitives/Text'

/** A post's `##` heading; the table of contents links here. */
export function ProseHeading({ className, ...props }: ComponentProps<'h2'>) {
	return (
		<Text
			as='h2'
			size='xl'
			weight='bold'
			tone='default'
			tight
			className={cn('mt-12 mb-4 scroll-mt-28', className)}
			{...props}
		/>
	)
}
