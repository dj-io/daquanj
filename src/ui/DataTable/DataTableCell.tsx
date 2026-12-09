import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { ALIGN_STYLES } from '@/ui/DataTable/alignStyles'
import { TableCell } from '@/ui/shadcn/table'

const HIGHLIGHT_STYLES =
	'bg-[color-mix(in_oklch,var(--blog-accent)_9%,var(--card))] ' +
	'text-foreground shadow-[inset_3px_0_0_var(--blog-accent)]'

type DataTableCellProps = {
	align: keyof typeof ALIGN_STYLES
	/** Monospace, figures lined up: for numbers and code. */
	mono?: boolean
	/** Part of a featured row. */
	highlight?: boolean
	children: ReactNode
}

/** A data table's cell. */
export function DataTableCell({
	align,
	mono = false,
	highlight = false,
	children,
}: DataTableCellProps) {
	return (
		<TableCell
			className={cn(
				'whitespace-normal px-4 py-3 text-muted-foreground',
				ALIGN_STYLES[align],
				mono && 'font-mono tabular-nums',
				highlight && HIGHLIGHT_STYLES,
			)}
		>
			{children}
		</TableCell>
	)
}
