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

// On writing pages, Writing becomes a link home.
function useFooterLinks(): NavLink[] {
	const pathname = usePathname()
	if (!pathname.startsWith(WRITING_PATH)) return SOCIAL_LINKS
	return SOCIAL_LINKS.map((link) =>
		link.name === 'Writing' ? HOME_LINK : link,
	)
}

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
