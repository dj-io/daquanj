import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Text } from '@/ui/primitives/Text'

/** A post's `###` heading. */
export function ProseSubheading({ className, ...props }: ComponentProps<'h3'>) {
	return (
		<Text
			as='h3'
			size='base'
			weight='semibold'
			tone='default'
			tight
			className={cn('mt-8 mb-3 scroll-mt-28', className)}
			{...props}
		/>
	)
}
