import '@/ui/global/globals.css'
import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Crimson_Text } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import { Box } from '@/ui/primitives/Box'
import { FullHeightColumn } from '@/ui/primitives/FullHeightColumn'
import { PostHogProvider } from '@/analytics/PostHogProvider'
import { Header } from '@/site/Header/Header'
import { IntroProvider } from '@/site/intro/IntroProvider'
import { SITE_URL } from '@/site/siteUrl'

/** The serif for the hero and articles, exposed as `--font-crimson`. */
const crimsonText = Crimson_Text({
	weight: ['400', '600', '700'],
	style: ['normal', 'italic'],
	subsets: ['latin'],
	variable: '--font-crimson',
})

/** The site's metadata: title, social cards, icons and canonical URL. */
export const metadata: Metadata = {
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

/** Fixed-scale viewport for phones. */
export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	maximumScale: 1,
	userScalable: false,
}

/**
 * Every page: the document and its fonts, analytics, themes, the intro
 * state, the header, then the page.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang='en' suppressHydrationWarning className={crimsonText.variable}>
			<body className='font-[family-name:var(--font-family-base)] antialiased bg-background'>
				<PostHogProvider>
					<ThemeProvider attribute='class' defaultTheme='system' disableTransitionOnChange>
						<FullHeightColumn>
							<IntroProvider>
								<Header />
								<Box className='flex-1 overflow-x-clip bg-background'>{children}</Box>
							</IntroProvider>
						</FullHeightColumn>
					</ThemeProvider>
				</PostHogProvider>
			</body>
		</html>
	)
}
