import type { ReactNode } from 'react'
import { CardContent } from '@/ui/shadcn/card'

const variantStyles = {
	meta: 'border-b py-3 text-[13px] leading-6 text-muted-foreground',
	body: 'py-4',
}

type FigureCardSectionProps = {
	variant: keyof typeof variantStyles
	children: ReactNode
}

export function FigureCardSection({ variant, children }: FigureCardSectionProps) {
	return <CardContent className={variantStyles[variant]}>{children}</CardContent>
}
