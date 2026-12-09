import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

/** A table in a post, scrolling sideways when it's wider than the page. */
export function ProseTable({ className, ...props }: ComponentProps<'table'>) {
	return (
		<Box className='my-8 overflow-x-auto'>
			<Box as='table' className={cn('w-full text-left text-sm', className)} {...props} />
		</Box>
	)
}
