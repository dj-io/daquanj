import { cn } from '@/ui/cn'
import { TableCell, TableRow } from '@/ui/shadcn/table'
import { ALIGN_STYLES } from '@/writing/figures/TableFigure/alignStyles'
import type { TableColumnSpec } from '@/writing/figures/TableFigure/TableColumnSpec'
import type { TableRowSpec } from '@/writing/figures/TableFigure/TableRowSpec'

const HIGHLIGHT_STYLES =
	'bg-[color-mix(in_oklch,var(--blog-accent)_9%,var(--card))] ' +
	'text-foreground shadow-[inset_3px_0_0_var(--blog-accent)]'

type TableFigureRowProps = {
	row: TableRowSpec
	columns: TableColumnSpec[]
}

/** A row of a table figure; a highlighted row gets an accent. */
export function TableFigureRow({ row, columns }: TableFigureRowProps) {
	return (
		<TableRow
			data-featured={row.highlight ? '' : undefined}
			className={row.highlight ? 'hover:bg-transparent' : undefined}
		>
			{columns.map((column) => (
				<TableCell
					key={column.key}
					className={cn(
						'whitespace-normal px-4 py-3 text-muted-foreground',
						ALIGN_STYLES[column.align],
						column.monospace && 'font-mono tabular-nums',
						row.highlight && HIGHLIGHT_STYLES,
					)}
				>
					{row.cells[column.key] ?? ''}
				</TableCell>
			))}
		</TableRow>
	)
}
