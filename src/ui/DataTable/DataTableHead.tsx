import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { ALIGN_STYLES } from '@/ui/DataTable/alignStyles'
import { TableHead } from '@/ui/shadcn/table'

type DataTableHeadProps = {
	align: keyof typeof ALIGN_STYLES
	children: ReactNode
}

/** A column heading: small, bold, spaced capitals. */
export function DataTableHead({ align, children }: DataTableHeadProps) {
	return (
		<TableHead
			className={cn(
				'h-auto whitespace-normal px-4 py-3 text-[0.72rem] font-semibold uppercase tracking-wider text-muted-foreground',
				ALIGN_STYLES[align],
			)}
		>
			{children}
		</TableHead>
	)
}
