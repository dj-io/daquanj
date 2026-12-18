import type { ReactNode } from 'react'
import { TableRow } from '@/ui/shadcn/table'

type DataTableRowProps = {
	// A featured row's cells carry the accent, so hover leaves it alone.
	highlight?: boolean
	children: ReactNode
}

export function DataTableRow({ highlight = false, children }: DataTableRowProps) {
	return (
		<TableRow
			data-featured={highlight ? '' : undefined}
			className={highlight ? 'hover:bg-transparent' : undefined}
		>
			{children}
		</TableRow>
	)
}
