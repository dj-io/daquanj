import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

export function ProseTableRow({ children }: { children: ReactNode }) {
	return <Box as='tr'>{children}</Box>
}
