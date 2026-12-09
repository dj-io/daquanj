import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SiteFooter } from '@/site/SiteFooter/SiteFooter'
import { WritingLayout } from '@/writing/WritingLayout'
import { WRITING_METADATA } from '@/writing/writingMetadata'

/** The writing section's metadata. */
export const metadata: Metadata = WRITING_METADATA

/** Every writing page, with the site's footer below. */
export default function Layout({ children }: { children: ReactNode }) {
	return <WritingLayout footer={<SiteFooter />}>{children}</WritingLayout>
}
