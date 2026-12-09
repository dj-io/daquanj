import { Box } from '@/ui/primitives/Box'
import { FooterLinks } from '@/site/SiteFooter/FooterLinks'

/** The footer at the end of a page's content. */
export function SiteFooter() {
	return (
		<Box as='footer' className='mt-auto'>
			<FooterLinks />
		</Box>
	)
}
