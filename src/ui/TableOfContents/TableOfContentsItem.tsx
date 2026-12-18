import Link from 'next/link'
import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'

type TableOfContentsItemProps = {
	href: string
	children: ReactNode
}

export function TableOfContentsItem({
	href,
	children,
}: TableOfContentsItemProps) {
	return (
		<Box as='li' className='text-base leading-7'>
			<Link
				href={href}
				className='text-foreground transition-colors hover:text-muted-foreground'
			>
				{children}
			</Link>
		</Box>
	)
}
