import '@/ui/global/globals.css'
import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { PostHogProvider } from '@/analytics/PostHogProvider'
import { SiteDocument } from '@/site/SiteDocument'
import { SITE_METADATA } from '@/site/siteMetadata'
import { SiteShell } from '@/site/SiteShell'
import { SITE_VIEWPORT } from '@/site/siteViewport'

/** The site's metadata. */
export const metadata: Metadata = SITE_METADATA

/** The site's viewport. */
export const viewport: Viewport = SITE_VIEWPORT

/** Every page: the document, analytics, then the site's frame. */
export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<SiteDocument>
			<PostHogProvider>
				<SiteShell>{children}</SiteShell>
			</PostHogProvider>
		</SiteDocument>
	)
}
