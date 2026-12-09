import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

/** A bulleted list in a post. */
export function ProseBulletList({ className, ...props }: ComponentProps<'ul'>) {
	return (
		<Box
			as='ul'
			className={cn(
				'my-5 list-disc space-y-2 pl-6 text-[1.05rem] leading-7',
				className,
			)}
			{...props}
		/>
	)
}
