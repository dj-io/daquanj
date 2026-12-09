import type { ReactNode } from 'react'
import { TableRow } from '@/ui/shadcn/table'

type DataTableRowProps = {
	/** A featured row: its cells carry the accent, so hover leaves it be. */
	highlight?: boolean
	children: ReactNode
}

/** A row of a data table. */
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
