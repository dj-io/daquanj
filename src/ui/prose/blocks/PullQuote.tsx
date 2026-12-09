import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

/** A quote set off from the prose: a serif italic beside an accent rule. */
export function PullQuote({ className, ...props }: ComponentProps<'blockquote'>) {
	return (
		<Box
			as='blockquote'
			className={cn(
				'my-8 scroll-mt-28 border-l-[3px] border-blog-accent pl-5',
				'font-crimson text-xl italic leading-relaxed text-grit',
				className,
			)}
			{...props}
		/>
	)
}
