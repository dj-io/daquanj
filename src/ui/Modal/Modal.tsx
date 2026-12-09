import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import { SURFACE_STYLES } from '@/ui/primitives/surfaceStyles'

/** A centered panel over a dimmed, blurred page. */
export function Modal({ children }: { children: ReactNode }) {
	return (
		<Box className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm'>
			<Box className={cn(SURFACE_STYLES, 'w-full max-w-md shadow-xl')}>
				{children}
			</Box>
		</Box>
	)
}
