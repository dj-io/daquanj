import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'
import { ProseTableRow } from '@/ui/prose/table/ProseTableRow'

type ProseTableProps = {
	head: ReactNode
	children: ReactNode
}

export function ProseTable({ head, children }: ProseTableProps) {
	return (
		<Box className='my-8 overflow-x-auto'>
			<Box as='table' className='w-full text-left text-sm'>
				<Box as='thead'>
					<ProseTableRow>{head}</ProseTableRow>
				</Box>
				<Box as='tbody'>{children}</Box>
			</Box>
		</Box>
	)
}
