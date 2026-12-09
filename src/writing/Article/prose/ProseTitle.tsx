import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Text } from '@/ui/primitives/Text'

/** A post's `#` heading. */
export function ProseTitle({ className, ...props }: ComponentProps<'h1'>) {
	return (
		<Text
			as='h1'
			size='2xl'
			weight='bold'
			tone='default'
			tight
			className={cn('mt-12 mb-4', className)}
			{...props}
		/>
	)
}
