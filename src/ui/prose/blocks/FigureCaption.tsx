import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

type FigureCaptionProps = {
	children: ReactNode
	centered?: boolean
}

export function FigureCaption({ children, centered = false }: FigureCaptionProps) {
	return (
		<Box
			as='figcaption'
			className={cn('text-sm leading-6 text-muted-foreground [&_p]:my-0', centered && 'text-center')}
		>
			{children}
		</Box>
	)
}
