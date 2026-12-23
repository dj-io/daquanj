import { BottomFade } from '@/ui/layout/BottomFade'
import { Box } from '@/ui/primitives/Box'
import { SiteFooter } from '@/site/SiteFooter/SiteFooter'

export function FixedSiteFooter() {
	return (
		<>
			<BottomFade layer='blur' />
			<BottomFade layer='veil' />
			<Box className='fixed inset-x-0 bottom-0 z-40'>
				<SiteFooter />
			</Box>
		</>
	)
}
