import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

/** An aside in a post, set off by a rule on its left. */
export function ProseNote({ children }: { children: ReactNode }) {
	return (
		<Box
			as='aside'
			className='my-8 border-l-[3px] border-blog-accent pl-5 text-[0.95em] leading-relaxed text-muted-foreground'
		>
			{children}
		</Box>
	)
}
