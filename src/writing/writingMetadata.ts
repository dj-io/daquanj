import type { Metadata } from 'next'

const TITLE = "Writing · Da'Quan Johnson"
const DESCRIPTION =
	'Field notes from applied AI, shipping software, and the work of thinking clearly.'

/** The writing section's title, social card, canonical URL and feed. */
export const WRITING_METADATA: Metadata = {
	title: TITLE,
	description: DESCRIPTION,
	openGraph: { title: TITLE, description: DESCRIPTION, type: 'website' },
	alternates: {
		canonical: '/writing',
		types: { 'application/rss+xml': '/writing/rss.xml' },
	},
}
