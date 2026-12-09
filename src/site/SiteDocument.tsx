import type { ReactNode } from 'react'
import { Crimson_Text } from 'next/font/google'

/** The serif for the hero and articles, exposed as `--font-crimson`. */
const crimsonText = Crimson_Text({
	weight: ['400', '600', '700'],
	style: ['normal', 'italic'],
	subsets: ['latin'],
	variable: '--font-crimson',
})

/** The `<html>` and `<body>` every page shares, with the site's fonts. */
export function SiteDocument({ children }: { children: ReactNode }) {
	return (
		<html lang='en' suppressHydrationWarning className={crimsonText.variable}>
			<body className='font-[family-name:var(--font-family-base)] antialiased bg-background'>
				{children}
			</body>
		</html>
	)
}
