import type { ReactNode } from 'react'
import { TableRow } from '@/ui/shadcn/table'

/** A data table's heading row, on a muted band that hover doesn't change. */
export function DataTableHeadRow({ children }: { children: ReactNode }) {
	return <TableRow className='bg-muted/60 hover:bg-muted/60'>{children}</TableRow>
}
