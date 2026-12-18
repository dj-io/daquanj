import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

export function ProseStrong({ className, ...props }: ComponentProps<'strong'>) {
	return (
		<Box
			as='strong'
			className={cn(
				'font-semibold text-foreground',
				className,
			)}
			{...props}
		/>
	)
}
