import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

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
