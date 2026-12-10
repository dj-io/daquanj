'use client'

import { trackLinkClick } from '@/analytics/trackLinkClick'
import { IconLink } from '@/ui/IconLink/IconLink'
import { FooterBar } from '@/ui/layout/FooterBar'

import { SOCIAL_ICON_MAP } from '@/site/SiteFooter/socialIconMap'
import { Copyright } from '@/site/SiteFooter/Copyright'
import { usePathname } from 'next/navigation'
import type { NavLink } from '@/ui/IconLink/NavLink'
import { SOCIAL_LINKS } from '@/site/SiteFooter/socialLinks'
import { WRITING_PATH } from '@/site/writingPath'

type SocialName = keyof typeof SOCIAL_ICON_MAP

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
 * The site's footer: social links, then the copyright on its own line,
 * until wide screens set them all in one edge-to-edge row.
 */
export function SiteFooter() {
	const links = useFooterLinks()

	return (
		<FooterBar note={<Copyright />}>
			{links.map((link) => (
				<IconLink
					key={link.name}
					link={link}
					icon={SOCIAL_ICON_MAP[link.name as SocialName]}
					onClick={() => trackLinkClick(link, 'footer')}
				/>
			))}
		</FooterBar>
	)
}
