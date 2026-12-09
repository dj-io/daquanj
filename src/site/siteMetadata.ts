import type { Metadata } from 'next'
import { SITE_URL } from '@/site/siteUrl'

/** The site's metadata: title, social cards, icons and canonical URL. */
export const SITE_METADATA: Metadata = {
	metadataBase: new URL(SITE_URL),
	themeColor: [
		{ media: '(prefers-color-scheme: light)', color: 'oklch(0.9472 0.0093 106.58)' },
		{ media: '(prefers-color-scheme: dark)',  color: 'oklch(0.1595 0.0021 286.16)' },
	],
	title: "a'Quan Johnson",
	description: 'Life Long Learner',
	authors: [{ name: 'Stratum Labs', url: 'https://stratumlabs.ai' }],
	keywords: ['DaquanJ', 'Life Long Learner', 'AI', 'Research', 'Write', 'Learn', 'Keep Thinking', 'Anthropic', 'OpenAI', 'Google', 'xAI', 'Gemini', 'Prompt to Conclusion', 'Write with AI', 'Learn with AI', 'Research with AI', 'AI Workspace', 'AI Co-worker', 'AI Research', 'AI Writing', 'AI Learning', 'NotebookLM'],
	applicationName: 'DaquanJ',
	generator: 'Next.js',
	robots: 'index, follow',
	icons: {
		icon: '/favicon.ico',
	},
	openGraph: {
		title: 'DaquanJ',
		description: 'Life Long Learner',
		url: SITE_URL,
		siteName: 'DaquanJ',
		images: [
			{
				url: `${SITE_URL}/images/gleam_crypto_punk.jpg`,
				width: 1200,
				height: 630,
				alt: 'DaquanJ',
			},
		],
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'DaquanJ',
		description: 'Life Long Learner',
		images: [`${SITE_URL}/images/gleam_crypto_punk.jpg`],
		creator: '@djdoesproduct',
	},
	alternates: {
		canonical: SITE_URL,
	},
}
