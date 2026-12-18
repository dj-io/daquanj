'use client'

import { trackLinkClick } from '@/analytics/trackLinkClick'
import { IconLink } from '@/ui/IconLink/IconLink'
import { FooterBar } from '@/ui/layout/FooterBar'

import { SOCIAL_ICON_MAP } from '@/site/SiteFooter/socialIconMap'
import { SOCIAL_BRAND_MAP } from '@/site/SiteFooter/socialBrandMap'
import { Copyright } from '@/site/SiteFooter/Copyright'
import { usePathname } from 'next/navigation'
import type { NavLink } from '@/ui/IconLink/NavLink'
import { SOCIAL_LINKS } from '@/site/SiteFooter/socialLinks'
import { WRITING_PATH } from '@/site/writingPath'

type SocialName = keyof typeof SOCIAL_ICON_MAP
type SocialBrandName = keyof typeof SOCIAL_BRAND_MAP

const HOME_LINK: NavLink = {
	name: 'Home',
	url: '/',
	handle: 'HOME',
	internal: true,
}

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
					brand={SOCIAL_BRAND_MAP[link.name as SocialBrandName]}
					onClick={() => trackLinkClick(link, 'footer')}
				/>
			))}
		</FooterBar>
	)
}
