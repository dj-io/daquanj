import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

/**
 * Artwork cropped to fill the cover: centered a little high and drawn wider
 * than the frame, on near-black, easing larger on hover.
 */
export function MediaCardArt({ children }: { children: ReactNode }) {
	return (
		<Box
			className='absolute inset-0 overflow-hidden bg-[#090909] transition-transform duration-500 group-hover:scale-[1.03]'
			aria-hidden
		>
			<Box className='absolute left-1/2 top-[48%] w-[118%] -translate-x-1/2 -translate-y-1/2'>
				{children}
			</Box>
		</Box>
	)
}
