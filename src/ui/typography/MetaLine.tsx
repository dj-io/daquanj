import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Stack } from '@/ui/primitives/Stack'

const sizeStyles = { xs: 'text-xs', caption: 'text-[13px]', sm: 'text-sm' }
const gapStyles = { tight: 'gap-x-1.5', normal: 'gap-2' }

type MetaLineProps = {
	size: keyof typeof sizeStyles
	/** Space between items: tight for words and dots, normal beside an icon. */
	gap?: keyof typeof gapStyles
	as?: 'p' | 'div'
	/** Let items flow onto a second line. */
	wrap?: boolean
	children: ReactNode
	/** Places the line among its siblings. */
	className?: string
}

/** A muted line of small facts: who, when, how long. */
export function MetaLine({
	size,
	gap = 'tight',
	as = 'div',
	wrap = false,
	children,
	className,
}: MetaLineProps) {
	return (
		<Stack
			as={as}
			direction='row'
			align='center'
			wrap={wrap}

			className={cn(gapStyles[gap], sizeStyles[size], 'text-muted-foreground', className)}
		>
			{children}
		</Stack>
	)
}
