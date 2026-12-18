import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import { TableOfContentsSummary } from '@/ui/TableOfContents/TableOfContentsSummary'

type TableOfContentsProps = {
	label: string
	children: ReactNode
	className?: string
}

export function TableOfContents({
	label,
	children,
	className,
}: TableOfContentsProps) {
	return (
		<Box
			as='details'
			className={cn(
				'group rounded-lg border border-foreground/[0.07]',
				'bg-foreground/[0.03]',
				className,
			)}
		>
			<TableOfContentsSummary>{label}</TableOfContentsSummary>
			<Box as='ol' className='space-y-1 px-4 pb-4'>
				{children}
			</Box>
		</Box>
	)
}
