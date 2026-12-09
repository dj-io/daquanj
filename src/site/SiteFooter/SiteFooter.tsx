'use client'

import { trackLinkClick } from '@/analytics/trackLinkClick'
import { IconLink } from '@/ui/IconLink/IconLink'
import { Stack } from '@/ui/primitives/Stack'
import { SOCIAL_ICON_MAP } from '@/site/SiteFooter/socialIconMap'
import { Copyright } from '@/site/SiteFooter/Copyright'
import { usePathname } from 'next/navigation'
import type { NavLink } from '@/ui/IconLink/NavLink'
import { SOCIAL_LINKS } from '@/site/SiteFooter/socialLinks'
import { WRITING_PATH } from '@/site/writingPath'

const HOME_LINK: NavLink = {
	name: 'Home',
	url: '/',
	handle: 'HOME',
	internal: true,
}

/** The footer's links; on writing pages, Writing becomes a way home. */
function useFooterLinks(): NavLink[] {
	const pathname = usePathname()
	if (!pathname.startsWith(WRITING_PATH)) return SOCIAL_LINKS
	return SOCIAL_LINKS.map((link) =>
		link.name === 'Writing' ? HOME_LINK : link,
	)
}

/**
 * The site's footer: social links, then the copyright. Wraps and centers on
 * mobile; from `sm` up it spans the page edge to edge.
 */
export function SiteFooter() {
	const links = useFooterLinks()

	return (
		<Stack
			as='footer'
			direction='row'
			wrap
			justify='center'
			className='w-full gap-x-6 gap-y-2 px-4 pt-8 pb-4 text-sm sm:justify-between sm:px-6 sm:pb-6'
		>
			{links.map((link) => (
				<IconLink
					key={link.name}
					link={link}
					icon={SOCIAL_ICON_MAP[link.name as keyof typeof SOCIAL_ICON_MAP]}
					onClick={() => trackLinkClick(link, 'footer')}
				/>
			))}
			<Copyright />
		</Stack>
	)
}
