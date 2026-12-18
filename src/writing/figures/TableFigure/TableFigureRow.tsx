import { DataTableCell } from '@/ui/DataTable/DataTableCell'
import { DataTableRow } from '@/ui/DataTable/DataTableRow'
import type { TableColumnSpec } from '@/writing/figures/TableFigure/TableColumnSpec'
import type { TableRowSpec } from '@/writing/figures/TableFigure/TableRowSpec'

type TableFigureRowProps = {
	row: TableRowSpec
	columns: TableColumnSpec[]
}

export function TableFigureRow({ row, columns }: TableFigureRowProps) {
	return (
		<DataTableRow highlight={row.highlight}>
			{columns.map((column) => (
				<DataTableCell
					key={column.key}
					align={column.align}
					mono={column.monospace}
					highlight={row.highlight}
				>
					{row.cells[column.key] ?? ''}
				</DataTableCell>
			))}
		</DataTableRow>
	)
}
