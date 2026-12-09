import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

/** Tiles two to a row. */
export function TileGrid({ children }: { children: ReactNode }) {
	return <Box className='grid grid-cols-2 gap-4'>{children}</Box>
}
