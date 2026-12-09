import type { ReactNode } from 'react'
import { Stack } from '@/ui/primitives/Stack'

/**
 * A page-wide `<footer>` row. Wraps and centers on mobile; from `sm` up its
 * items spread edge to edge.
 */
export function FooterBar({ children }: { children: ReactNode }) {
	return (
		<Stack
			as='footer'
			direction='row'
			wrap
			justify='center'
			className='w-full gap-x-6 gap-y-2 px-4 pt-8 pb-4 text-sm sm:justify-between sm:px-6 sm:pb-6'
		>
			{children}
		</Stack>
	)
}
