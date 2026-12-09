import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Card } from '@/ui/shadcn/card'

/** The flat card a data figure sits in: tables, stats, pseudocode. */
export function FigureCard({ className, ...props }: ComponentProps<typeof Card>) {
	return <Card className={cn('gap-0 py-0 shadow-none', className)} {...props} />
}
