import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

/** An inline Markdown image in a post. */
export function ProseImage({ className, alt, ...props }: ComponentProps<'img'>) {
	return (
		<Box
			as='img'
			alt={alt ?? ''}
			className={cn('my-8 w-full rounded-lg', className)}
			{...props}
		/>
	)
}
