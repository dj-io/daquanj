import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Text } from '@/ui/primitives/Text'

type ProseHeadingProps = ComponentProps<'h2'> & { number?: number }

export function ProseHeading({
	number,
	className,
	children,
	...props
}: ProseHeadingProps) {
	return (
		<Text
			as='h2'
			size='2xl'
			weight='medium'
			tone='default'
			tight
			className={cn('mt-14 mb-4 scroll-mt-28', className)}
			{...props}
		>
			{number !== undefined && (
				<Text tone='muted' weight='normal' tabular className='mr-4'>
					{number}
				</Text>
			)}
			{children}
		</Text>
	)
}
