import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

type ScreenReaderOnlyProps = {
	as?: 'span' | 'p' | 'h1' | 'h2' | 'h3'
	children: ReactNode
}

/**
 * Words only screen readers announce: a heading or label the design shows
 * another way, such as a page whose cards are its title.
 */
export function ScreenReaderOnly({ as = 'span', children }: ScreenReaderOnlyProps) {
	return <Box as={as} className='sr-only'>{children}</Box>
}
