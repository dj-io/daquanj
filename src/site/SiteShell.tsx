import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'
import { FullHeightColumn } from '@/ui/primitives/FullHeightColumn'
import { Header } from '@/site/Header/Header'
import { IntroProvider } from '@/site/intro/IntroProvider'
import { ThemeProvider } from '@/site/ThemeProvider'

/** Every page's frame: themes, the intro state, the header, then the page. */
export function SiteShell({ children }: { children: ReactNode }) {
	return (
		<ThemeProvider attribute='class' defaultTheme='system' disableTransitionOnChange>
			<FullHeightColumn>
				<IntroProvider>
					<Header />
					<Box className='flex-1 overflow-x-clip bg-background'>{children}</Box>
				</IntroProvider>
			</FullHeightColumn>
		</ThemeProvider>
	)
}
