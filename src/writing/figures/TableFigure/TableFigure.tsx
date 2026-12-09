'use client'

import { cn } from '@/ui/cn'
import { FigureCard } from '@/writing/figures/FigureCard/FigureCard'
import { FigureCardHeader } from '@/writing/figures/FigureCard/FigureCardHeader'
import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/ui/shadcn/table'
import { asBoolean } from '@/writing/figures/spec/asBoolean'
import { asString } from '@/writing/figures/spec/asString'
import { ALIGN_STYLES } from '@/writing/figures/TableFigure/alignStyles'
import { SortButton } from '@/writing/figures/TableFigure/SortButton'
import { TableFigureRow } from '@/writing/figures/TableFigure/TableFigureRow'
import { useMemo, useState } from 'react'
import type { TableRowSpec } from '@/writing/figures/TableFigure/TableRowSpec'
import type { TableColumnSpec } from '@/writing/figures/TableFigure/TableColumnSpec'

/** Sortable rows: sort by a column, or flip the order if already sorted by it. */
function useSortedRows(rows: TableRowSpec[]) {
	const [sortKey, setSortKey] = useState<string>()
	const [direction, setDirection] = useState<'asc' | 'desc'>('asc')

	const sortedRows = useMemo(() => {
		if (!sortKey) return rows
		return [...rows].sort((left, right) => {
			const a = left.cells[sortKey] ?? ''
			const b = right.cells[sortKey] ?? ''
			const order = a.localeCompare(b, undefined, { numeric: true })
			return direction === 'asc' ? order : -order
		})
	}, [direction, rows, sortKey])

	const sortBy = (key: string) => {
		if (sortKey === key) {
			setDirection((current) => (current === 'asc' ? 'desc' : 'asc'))
			return
		}
		setSortKey(key)
		setDirection('asc')
	}

	return { sortedRows, sortKey, direction, sortBy }
}

/** A table spec's columns; ones without a key are skipped. */
function readColumns(spec: Record<string, unknown>): TableColumnSpec[] {
	if (!Array.isArray(spec.columns)) return []
	return spec.columns.flatMap((column) => {
		if (!column || typeof column !== 'object') return []
		const record = column as Record<string, unknown>
		const key = asString(record.key)
		if (!key) return []
		const align = asString(record.align)
		return [
			{
				key,
				label: asString(record.label) ?? key,
				align: align === 'right' || align === 'center' ? align : 'left',
				monospace: asBoolean(record.monospace),
			},
		]
	})
}

/** A table spec's rows; malformed ones are skipped. */
function readRows(spec: Record<string, unknown>): TableRowSpec[] {
	if (!Array.isArray(spec.rows)) return []
	return spec.rows.flatMap((row) => {
		if (!row || typeof row !== 'object') return []
		const record = row as Record<string, unknown>
		const cells =
			record.cells &&
			typeof record.cells === 'object' &&
			!Array.isArray(record.cells)
				? (record.cells as Record<string, string>)
				: {}
		return [{ cells, highlight: Boolean(record.highlight) }]
	})
}

/** A data table; with `sortable`, each heading sorts by its column. */
export function TableFigure({ spec }: { spec: Record<string, unknown> }) {
	const title = asString(spec.title)
	const sortable = asBoolean(spec.sortable) ?? false
	const columns = readColumns(spec)
	const { sortedRows, sortKey, direction, sortBy } = useSortedRows(readRows(spec))

	return (
		<FigureCard>
			{title ? <FigureCardHeader title={title} /> : null}
			<Table>
				<TableHeader>
					<TableRow className='bg-muted/60 hover:bg-muted/60'>
						{columns.map((column) => (
							<TableHead
								key={column.key}
								className={cn(
									'h-auto whitespace-normal px-4 py-3 text-[0.72rem] font-semibold uppercase tracking-wider text-muted-foreground',
									ALIGN_STYLES[column.align],
								)}
							>
								{sortable ? (
									<SortButton
										label={column.label}
										direction={sortKey === column.key ? direction : undefined}
										onSort={() => sortBy(column.key)}
									/>
								) : (
									column.label
								)}
							</TableHead>
						))}
					</TableRow>
				</TableHeader>
				<TableBody>
					{sortedRows.map((row, index) => (
						<TableFigureRow key={index} row={row} columns={columns} />
					))}
				</TableBody>
			</Table>
		</FigureCard>
	)
}
