import type { ReactNode } from 'react'
import { TableRow } from '@/ui/shadcn/table'

export function DataTableHeadRow({ children }: { children: ReactNode }) {
	return <TableRow className='bg-muted/60 hover:bg-muted/60'>{children}</TableRow>
}
