import Link from 'next/link'
import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

/** One row of a link list: the whole row is the link, lit on hover. */
export function LinkListItem({ href, children }: { href: string; children: ReactNode }) {
	return (
		<Box as='li' className='border-b border-border last:border-b-0'>
			<Link href={href} className='group block px-5 py-6 transition-colors hover:bg-muted/40'>
				{children}
			</Link>
		</Box>
	)
}
