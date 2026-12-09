import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { PageGutter } from '@/ui/layout/PageGutter'
import { Box } from '@/ui/primitives/Box'
import { FullHeightColumn } from '@/ui/primitives/FullHeightColumn'
import { SiteFooter } from '@/site/SiteFooter/SiteFooter'

const TITLE = "Writing · Da'Quan Johnson"
const DESCRIPTION =
	'Field notes from applied AI, shipping software, and the work of thinking clearly.'

/** The writing section's title, social card, canonical URL and feed. */
export const metadata: Metadata = {
	title: TITLE,
	description: DESCRIPTION,
	openGraph: { title: TITLE, description: DESCRIPTION, type: 'website' },
	alternates: {
		canonical: '/writing',
		types: { 'application/rss+xml': '/writing/rss.xml' },
	},
}

/**
 * Every writing page, with the site's footer below. The mark at the top of
 * the content is what the header watches to know when to slide away.
 */
export default function Layout({ children }: { children: ReactNode }) {
	return (
		<FullHeightColumn>
			<PageGutter>
				<Box id='blog-content-start' className='h-px w-px' aria-hidden />
				{children}
			</PageGutter>

			<SiteFooter />
		</FullHeightColumn>
	)
}
