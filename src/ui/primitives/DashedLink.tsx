import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'

/** An inline link with a dashed underline, for links inside prose. */
export function DashedLink({ className, ...props }: ComponentProps<'a'>) {
	return (
		<a
			className={cn(
				'underline decoration-dashed decoration-current/70',
				'underline-offset-[0.22em] transition-colors',
				'hover:text-grit hover:decoration-grit',
				className,
			)}
			{...props}
		/>
	)
}
