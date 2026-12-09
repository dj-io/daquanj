import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'
import { FullHeightColumn } from '@/ui/primitives/FullHeightColumn'

type WritingLayoutProps = {
	children: ReactNode
	/** Rendered after the page; the route passes the site's footer. */
	footer: ReactNode
}

/**
 * Every writing page's frame. The mark at the top of the content is what
 * the header watches to know when to slide away.
 */
export function WritingLayout({ children, footer }: WritingLayoutProps) {
	return (
		<FullHeightColumn>
			<Box className='flex-1 px-5 pb-8 pt-24 sm:px-8 sm:pt-20'>
				<Box id='blog-content-start' className='h-px w-px' aria-hidden />
				{children}
			</Box>
			{footer}
		</FullHeightColumn>
	)
}
