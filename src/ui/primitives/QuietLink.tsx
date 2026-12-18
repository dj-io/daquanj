import Link from 'next/link'
import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'

export function QuietLink({ className, ...props }: ComponentProps<typeof Link>) {
	return (
		<Link className={cn('transition-colors hover:text-foreground', className)} {...props} />
	)
}
