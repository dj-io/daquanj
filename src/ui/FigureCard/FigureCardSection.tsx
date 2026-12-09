import type { ReactNode } from 'react'
import { CardContent } from '@/ui/shadcn/card'

const variantStyles = {
	/** Small muted facts above the content, ruled off below. */
	meta: 'border-b py-3 text-[13px] leading-6 text-muted-foreground',
	/** The figure's main content. */
	body: 'py-4',
}

type FigureCardSectionProps = {
	variant: keyof typeof variantStyles
	children: ReactNode
}

/** A band of a figure card. */
export function FigureCardSection({ variant, children }: FigureCardSectionProps) {
	return <CardContent className={variantStyles[variant]}>{children}</CardContent>
}
