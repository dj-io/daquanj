import '@/ui/global/globals.css'
import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Crimson_Text } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import { PageBody } from '@/ui/layout/PageBody'
import { SiteBody } from '@/ui/layout/SiteBody'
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

const NAME = "Da'Quan Johnson"
// Plain "Engineer", as the hero says: no prefix to hedge or box it in.
const TITLE = `${NAME} · Engineer`
const DESCRIPTION = 'Engineer. Building AI tools and products.'
const IMAGE = `${SITE_URL}/images/gleam_crypto_punk.jpg`

/** The site's metadata: title, social cards, icons and canonical URL. */
export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: TITLE,
	description: DESCRIPTION,
	authors: [{ name: NAME, url: SITE_URL }],
	keywords: [
		NAME,
		'DaquanJ',
		'Product Engineer',
		'Product Engineering',
		'Product-minded engineer',
		'0 to 1',
		'Customer discovery',
		'AI products',
		'AI agents',
		'Grit',
		'JAC',
	],
	applicationName: NAME,
	generator: 'Next.js',
	robots: 'index, follow',
	icons: { icon: '/favicon.ico' },
	openGraph: {
		title: TITLE,
		description: DESCRIPTION,
		url: SITE_URL,
		siteName: NAME,
		images: [{ url: IMAGE, width: 1200, height: 630, alt: NAME }],
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: TITLE,
		description: DESCRIPTION,
		images: [IMAGE],
		creator: '@djdoesproduct',
	},
	alternates: { canonical: SITE_URL },
}

/** Fixed-scale viewport for phones, and the browser chrome's colour. */
export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	maximumScale: 1,
	userScalable: false,
	themeColor: [
		{
			media: '(prefers-color-scheme: light)',
			color: 'oklch(0.9472 0.0093 106.58)',
		},
		{
			media: '(prefers-color-scheme: dark)',
			color: 'oklch(0.1595 0.0021 286.16)',
		},
	],
}

/**
 * Every page: the document and its fonts, analytics, themes, the intro
 * state, the header, then the page.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html
			lang='en'
			suppressHydrationWarning
			className={crimsonText.variable}
		>
			<SiteBody>
				<PostHogProvider>
					<ThemeProvider
						attribute='class'
						defaultTheme='system'
						disableTransitionOnChange
					>
						<FullHeightColumn>
							<IntroProvider>
								<Header />
								<PageBody>{children}</PageBody>
							</IntroProvider>
						</FullHeightColumn>
					</ThemeProvider>
				</PostHogProvider>
			</SiteBody>

		</html>
	)
}
