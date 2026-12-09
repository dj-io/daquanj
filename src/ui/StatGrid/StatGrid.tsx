import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { CardContent } from '@/ui/shadcn/card'

const columnStyles = { 2: 'grid-cols-2', 4: 'grid-cols-2 min-[40rem]:grid-cols-4' }

type StatGridProps = {
	/** Four go two by two on phones. */
	columns: keyof typeof columnStyles
	children: ReactNode
}

/** Headline numbers in a grid, inside a figure card. */
export function StatGrid({ columns, children }: StatGridProps) {
	return (
		<CardContent className={cn('grid gap-0 pb-2', columnStyles[columns])}>
			{children}
		</CardContent>
	)
}
